from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/submit')
def submit():
    return render_template('submit.html')

@app.route('/track')
def track():
    return render_template('track.html')

@app.route('/transparency')
def transparency():
    return render_template('transparency.html')

@app.route('/admin/login')
def admin_login():
    return render_template('login.html')

@app.route('/admin/dashboard')
def admin_dashboard():
    return render_template('admin_dashboard.html')

@app.route('/admin/complaints')
def admin_complaints():
    return render_template('admin_complaints.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)
