from flask import Flask, request, jsonify
from supabase import create_client
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# 🔑 your supabase details
url = "https://ycxurxtebwmyjthllsmm.supabase.co"
key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljeHVyeHRlYndteWp0aGxsc21tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU5MzM4MDMsImV4cCI6MjEwMTUwOTgwM30.1o-t2DQq-BQ9UnqZdCmsLXM-iLomp3iJLQm6rpUJBOU"

supabase = create_client(url, key)

# -------- REGISTER API --------
@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.json
        auth_header = request.headers.get("Authorization")
        print("AUTH HEADER EXISTS:", bool(auth_header))
        supabase.table("users").insert({
            "first_name": data["firstName"],
            "last_name": data["lastName"],
            "gender": data["gender"],
            "rollnumber": data["rollnumber"],
            "email": data["email"],
            "branch": data["branch"],
            "mobile": data["mobile"],
            "password": data["password"]
        }).execute()

        return jsonify({"message": "Registered successfully!"})

    except Exception as e:
        print("ERROR:", repr(e))
        return jsonify({"message": str(e)}), 500


# ✅ VERY IMPORTANT (you missed this)
@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.json or {}
        username = data.get("username", "").strip()
        password = data.get("password", "")
        if not username or not password:
            return jsonify({"message": "Username and password are required."}), 400

        result = supabase.table("users").select("first_name, password").eq("email", username).execute()
        students = result.data or []
        if not students:
            result = supabase.table("users").select("first_name, password").eq("rollnumber", username).execute()
            students = result.data or []
        if not students:
            return jsonify({"message": "Account not found."}), 404
        if students[0]["password"] != password:
            return jsonify({"message": "Incorrect password."}), 401
        return jsonify({"message": f"Welcome, {students[0]['first_name']}!"})
    except Exception as e:
        print("ERROR:", e)
        return jsonify({"message": "Server error"}), 500


if __name__ == '__main__':
    app.run(debug=True)
