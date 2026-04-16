import os
import uuid
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_bcrypt import Bcrypt
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database Configuration
host = os.getenv('MYSQL_HOST', 'localhost')
port = os.getenv('MYSQL_PORT', '3306')
user = os.getenv('MYSQL_USER')
password = os.getenv('MYSQL_PASSWORD')
db_name = os.getenv('MYSQL_DB')

app.config['SQLALCHEMY_DATABASE_URI'] = f"mysql+pymysql://{user}:{password}@{host}:{port}/{db_name}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')

db = SQLAlchemy(app)
jwt = JWTManager(app)
bcrypt = Bcrypt(app)

# User Model (for Admin and HR)
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    staff_id = db.Column(db.String(10), unique=True, nullable=False)
    name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    phone = db.Column(db.String(15), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    department = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(100), nullable=False) # 'Admin', 'HR', etc.
    reporting_manager = db.Column(db.String(255), nullable=False)
    salary = db.Column(db.Numeric(10, 2), nullable=False)
    joining_date = db.Column(db.Date, nullable=False)
    employee_type = db.Column(db.String(50), nullable=False)
    id_type = db.Column(db.String(50), nullable=False)
    id_number = db.Column(db.String(50), nullable=False)
    bank_name = db.Column(db.String(255), nullable=False)
    account_number = db.Column(db.String(100), nullable=False)
    ifsc_code = db.Column(db.String(11), nullable=False)
    emergency_contact_name = db.Column(db.String(255), nullable=False)
    emergency_phone = db.Column(db.String(15), nullable=False)
    profile_image = db.Column(db.Text, nullable=True) # Base64 or URL
    force_password_change = db.Column(db.Boolean, default=True)
    is_deleted = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

# Employee Model
class Employee(db.Model):
    __tablename__ = 'employees'
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    employee_id = db.Column(db.String(10), unique=True, nullable=False)
    name = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    phone = db.Column(db.String(15), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    department = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(100), nullable=False)
    reporting_manager = db.Column(db.String(255), nullable=False)
    salary = db.Column(db.Numeric(10, 2), nullable=False)
    joining_date = db.Column(db.Date, nullable=False)
    employee_type = db.Column(db.String(50), nullable=False)
    id_type = db.Column(db.String(50), nullable=False)
    id_number = db.Column(db.String(50), nullable=False)
    bank_name = db.Column(db.String(255), nullable=False)
    account_number = db.Column(db.String(100), nullable=False)
    ifsc_code = db.Column(db.String(11), nullable=False)
    emergency_contact_name = db.Column(db.String(255), nullable=False)
    emergency_phone = db.Column(db.String(15), nullable=False)
    profile_image = db.Column(db.Text, nullable=True)
    force_password_change = db.Column(db.Boolean, default=True)
    is_deleted = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

# Attendance Model
class Attendance(db.Model):
    __tablename__ = 'attendance'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(36), nullable=False)
    date = db.Column(db.Date, default=datetime.date.today)
    login_time = db.Column(db.DateTime, nullable=True)
    logout_time = db.Column(db.DateTime, nullable=True)
    work_hours = db.Column(db.Float, default=0.0)

# Create Database and Admin User
def init_db():
    with app.app_context():
        db.create_all()
        admin_email = os.getenv('ADMIN_EMAIL')
        admin_password = os.getenv('ADMIN_PASSWORD')
        
        if not admin_email or not admin_password:
            print("Warning: ADMIN_EMAIL or ADMIN_PASSWORD not set in .env")
            return

        admin = User.query.filter_by(email=admin_email).first()
        if not admin:
            admin = User(
                staff_id="ADMIN001",
                name="System Admin",
                email=admin_email,
                phone="0000000000",
                password_hash=bcrypt.generate_password_hash(admin_password).decode('utf-8'),
                department="Management",
                role="Admin",
                reporting_manager="None",
                salary=0,
                joining_date=datetime.date.today(),
                employee_type="Full-time",
                id_type="PAN",
                id_number="ADMIN00000",
                bank_name="Admin Bank",
                account_number="0000000000",
                ifsc_code="ADMIN000000",
                emergency_contact_name="None",
                emergency_phone="0000000000"
            )
            db.session.add(admin)
            db.session.commit()
            print(f"Initial Admin created with credentials from .env: {admin_email}")
        else:
            print(f"Admin account already exists. Manual changes in Account Settings will persist.")

# Helper function to generate next staff ID
def get_next_staff_id():
    last_staff = User.query.filter(User.staff_id.like('S%')).order_by(User.staff_id.desc()).first()
    if not last_staff:
        return "S001"
    
    last_id_num = int(last_staff.staff_id[1:])
    next_id_num = last_id_num + 1
    return f"S{next_id_num:03d}"

# Helper function to generate next employee ID
def get_next_employee_id():
    last_emp = Employee.query.order_by(Employee.employee_id.desc()).first()
    if not last_emp:
        return "E001"
    
    last_id_num = int(last_emp.employee_id[1:])
    next_id_num = last_id_num + 1
    return f"E{next_id_num:03d}"

@app.route('/api/admin/login', methods=['POST'])
def login():
    data = request.json
    identifier = data.get('email', '').strip()
    password = data.get('password', '').strip()

    if not identifier or not password:
        return jsonify({"msg": "Identifier and password required"}), 400

    # User lookup
    user = User.query.filter((User.email == identifier) | (User.staff_id == identifier)).first()
    if not user:
        user = Employee.query.filter((Employee.email == identifier) | (Employee.employee_id == identifier)).first()
    
    if user:
        if not user.is_active or user.is_deleted:
            return jsonify({"msg": "Account is inactive or deactivated. Please contact HR."}), 403
            
        if bcrypt.check_password_hash(user.password_hash, password):
            # Record Attendance
            today = datetime.date.today()
            att = Attendance.query.filter_by(user_id=user.id, date=today).first()
            if not att:
                att = Attendance(user_id=user.id, login_time=datetime.datetime.now())
                db.session.add(att)
                db.session.commit()

            access_token = create_access_token(identity=user.id)
            return jsonify({
                "access_token": access_token, 
                "user": {
                    "name": user.name, 
                    "role": user.role, 
                    "email": user.email, 
                    "force_password_change": user.force_password_change
                }
            }), 200
    
    return jsonify({"msg": "Invalid credentials"}), 401

@app.route('/api/user/logout', methods=['POST'])
@jwt_required()
def logout():
    user_id = get_jwt_identity()
    today = datetime.date.today()
    att = Attendance.query.filter_by(user_id=user_id, date=today).first()
    if att and att.login_time and not att.logout_time:
        att.logout_time = datetime.datetime.now()
        duration = (att.logout_time - att.login_time).total_seconds() / 3600
        att.work_hours = duration
        db.session.commit()
    return jsonify({"msg": "Logged out successfully"}), 200

# --- EMPLOYEE TRACKING & ACTIONS ---

@app.route('/api/hr/employees/tracking', methods=['GET'])
@jwt_required()
def get_employees_tracking():
    employees = Employee.query.filter_by(is_deleted=False).all()
    today = datetime.date.today()
    results = []
    for emp in employees:
        att = Attendance.query.filter_by(user_id=emp.id, date=today).first()
        results.append({
            "id": emp.id,
            "employee_id": emp.employee_id,
            "name": emp.name,
            "email": emp.email,
            "department": emp.department,
            "role": emp.role,
            "is_active": emp.is_active,
            "login_time": att.login_time.strftime('%H:%M') if att and att.login_time else "N/A",
            "logout_time": att.logout_time.strftime('%H:%M') if att and att.logout_time else "N/A",
            "work_hours": round(att.work_hours, 2) if att else 0,
            "force_password_change": emp.force_password_change
        })
    return jsonify(results), 200

@app.route('/api/hr/employee/status/<string:id>', methods=['PUT'])
@jwt_required()
def toggle_employee_status(id):
    emp = Employee.query.get(id)
    if not emp: return jsonify({"msg": "Employee not found"}), 404
    emp.is_active = not emp.is_active
    db.session.commit()
    return jsonify({"msg": f"Employee {'activated' if emp.is_active else 'deactivated'} successfully"}), 200

@app.route('/api/hr/employee/delete/<string:id>', methods=['DELETE'])
@jwt_required()
def delete_employee(id):
    emp = Employee.query.get(id)
    if not emp: return jsonify({"msg": "Employee not found"}), 404
    emp.is_deleted = True
    db.session.commit()
    return jsonify({"msg": "Employee record deleted successfully"}), 200

@app.route('/api/hr/employees/bulk-action', methods=['POST'])
@jwt_required()
def bulk_action():
    data = request.json
    ids = data.get('ids', [])
    action = data.get('action') 
    if not ids or not action: return jsonify({"msg": "Invalid request"}), 400
    status = True if action == 'activate' else False
    Employee.query.filter(Employee.id.in_(ids)).update({Employee.is_active: status}, synchronize_session=False)
    db.session.commit()
    return jsonify({"msg": f"Successfully {action}ed {len(ids)} employees"}), 200

@app.route('/api/user/me', methods=['GET'])
@jwt_required()
def get_user_info():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        user = Employee.query.get(user_id)
    
    if not user:
        return jsonify({"msg": "User not found"}), 404
    
    return jsonify({
        "name": user.name,
        "role": user.role,
        "email": user.email,
        "phone": user.phone,
        "profile_image": user.profile_image,
        "msg": f"Welcome {user.name}"
    }), 200

@app.route('/api/user/update', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        user = Employee.query.get(user_id)
    
    if not user:
        return jsonify({"msg": "User not found"}), 404
    
    data = request.json
    if 'name' in data: user.name = data['name']
    if 'email' in data: user.email = data['email']
    if 'phone' in data: user.phone = data['phone']
    if 'profile_image' in data: user.profile_image = data['profile_image']
    
    try:
        db.session.commit()
        return jsonify({"msg": "Profile updated successfully", "user": {"name": user.name, "email": user.email, "role": user.role}}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 500

@app.route('/api/user/change-password', methods=['PUT'])
@jwt_required()
def change_password():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        user = Employee.query.get(user_id)
    
    if not user:
        return jsonify({"msg": "User not found"}), 404
    
    data = request.json
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    if not bcrypt.check_password_hash(user.password_hash, current_password):
        return jsonify({"msg": "Incorrect current password"}), 400
    
    user.password_hash = bcrypt.generate_password_hash(new_password).decode('utf-8')
    user.force_password_change = False
    db.session.commit()
    return jsonify({"msg": "Password updated successfully"}), 200

@app.route('/api/staff/create', methods=['POST'])
@jwt_required()
def create_staff():
    user_id = get_jwt_identity()
    admin = User.query.get(user_id)
    if not admin or admin.role != 'Admin':
        return jsonify({"msg": "Unauthorized"}), 403

    data = request.json
    required_fields = ['name', 'email', 'phone', 'department', 'role', 'salary', 'joining_date', 'employee_type']
    for field in required_fields:
        if not data.get(field):
            return jsonify({"msg": f"Field {field} is required"}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({"msg": "Email already exists"}), 400

    staff_id = get_next_staff_id()
    password_hash = bcrypt.generate_password_hash("reachskyline123").decode('utf-8')

    try:
        new_staff = User(
            staff_id=staff_id,
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            password_hash=password_hash,
            department=data['department'],
            role=data['role'],
            reporting_manager=data.get('reporting_manager', 'CEO'),
            salary=data['salary'],
            joining_date=datetime.datetime.strptime(data['joining_date'], '%Y-%m-%d').date(),
            employee_type=data['employee_type'],
            id_type=data.get('id_type', ''),
            id_number=data.get('id_number', ''),
            bank_name=data.get('bank_name', ''),
            account_number=data.get('account_number', ''),
            ifsc_code=data.get('ifsc_code', ''),
            emergency_contact_name=data.get('emergency_contact_name', ''),
            emergency_phone=data.get('emergency_phone', ''),
            is_active=True
        )
        db.session.add(new_staff)
        db.session.commit()
        return jsonify({"msg": "Staff created successfully", "staff_id": staff_id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 500

@app.route('/api/admin/staff', methods=['GET'])
@jwt_required()
def get_all_staff():
    user_id = get_jwt_identity()
    admin = User.query.get(user_id)
    if not admin or admin.role != 'Admin':
        return jsonify({"msg": "Unauthorized"}), 403

    staff_list = User.query.filter(User.role != 'Admin').all()
    output = []
    for s in staff_list:
        output.append({
            "id": s.id,
            "staff_id": s.staff_id,
            "name": s.name,
            "email": s.email,
            "phone": s.phone,
            "department": s.department,
            "role": s.role,
            "joining_date": str(s.joining_date),
            "is_active": s.is_active
        })
    return jsonify(output), 200

@app.route('/api/staff/<string:id>', methods=['GET'])
@jwt_required()
def get_staff(id):
    staff = User.query.filter_by(staff_id=id).first()
    if not staff:
        return jsonify({"msg": "Staff not found"}), 404
    
    return jsonify({
        "staff_id": staff.staff_id,
        "name": staff.name,
        "email": staff.email,
        "phone": staff.phone,
        "department": staff.department,
        "role": staff.role,
        "salary": float(staff.salary),
        "joining_date": str(staff.joining_date),
        "employee_type": staff.employee_type,
        "id_type": staff.id_type,
        "id_number": staff.id_number,
        "bank_name": staff.bank_name,
        "account_number": staff.account_number,
        "ifsc_code": staff.ifsc_code,
        "reporting_manager": staff.reporting_manager
    }), 200

# HR Employee Management Endpoints
@app.route('/api/hr/employee/create', methods=['POST'])
@jwt_required()
def create_employee():
    hr_id = get_jwt_identity()
    hr_user = User.query.get(hr_id)
    if not hr_user or hr_user.role not in ['HR', 'HR Manager']:
        return jsonify({"msg": "Unauthorized. Only HR can manage employees."}), 403

    data = request.json
    
    # Base validation
    required_fields = ['name', 'email', 'phone', 'department', 'role', 'salary', 'joining_date', 'employee_type', 'id_type', 'id_number', 'bank_name', 'account_number', 'ifsc_code']
    for field in required_fields:
        if not data.get(field):
            return jsonify({"msg": f"Field {field} is required"}), 400

    if Employee.query.filter_by(email=data['email']).first():
        return jsonify({"msg": "Email already exists"}), 400

    # Generate employee ID
    employee_id = get_next_employee_id()
    
    # Default password
    password_hash = bcrypt.generate_password_hash("reachskyline123").decode('utf-8')

    try:
        new_employee = Employee(
            employee_id=employee_id,
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            password_hash=password_hash,
            department=data['department'],
            role=data['role'],
            reporting_manager=data.get('reporting_manager', 'Manager'),
            salary=data['salary'],
            joining_date=datetime.datetime.strptime(data['joining_date'], '%Y-%m-%d').date(),
            employee_type=data['employee_type'],
            id_type=data['id_type'],
            id_number=data['id_number'],
            bank_name=data['bank_name'],
            account_number=data['account_number'],
            ifsc_code=data['ifsc_code'],
            emergency_contact_name=data.get('emergency_contact_name', ''),
            emergency_phone=data.get('emergency_phone', ''),
            is_active=True
        )
        db.session.add(new_employee)
        db.session.commit()
        return jsonify({"msg": "Employee created successfully", "employee_id": employee_id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 500

@app.route('/api/hr/employees', methods=['GET'])
@jwt_required()
def get_employees():
    hr_id = get_jwt_identity()
    hr_user = User.query.get(hr_id)
    if not hr_user or hr_user.role not in ['HR', 'HR Manager']:
        return jsonify({"msg": "Unauthorized"}), 403

    employees = Employee.query.all()
    output = []
    for emp in employees:
        output.append({
            "id": emp.id,
            "employee_id": emp.employee_id,
            "name": emp.name,
            "email": emp.email,
            "phone": emp.phone,
            "department": emp.department,
            "role": emp.role,
            "is_active": emp.is_active,
            "status": "Active" if emp.is_active else "Inactive"
        })
    return jsonify(output), 200

@app.route('/api/hr/employee/<string:id>', methods=['GET'])
@jwt_required()
def get_employee_by_id(id):
    hr_id = get_jwt_identity()
    hr_user = User.query.get(hr_id)
    if not hr_user or hr_user.role not in ['HR', 'HR Manager']:
        return jsonify({"msg": "Unauthorized"}), 403

    emp = Employee.query.get(id)
    if not emp:
        return jsonify({"msg": "Employee not found"}), 404
    
    return jsonify({
        "id": emp.id,
        "employee_id": emp.employee_id,
        "name": emp.name,
        "email": emp.email,
        "phone": emp.phone,
        "department": emp.department,
        "role": emp.role,
        "reporting_manager": emp.reporting_manager,
        "salary": float(emp.salary),
        "joining_date": str(emp.joining_date),
        "employee_type": emp.employee_type,
        "id_type": emp.id_type,
        "id_number": emp.id_number,
        "bank_name": emp.bank_name,
        "account_number": emp.account_number,
        "ifsc_code": emp.ifsc_code,
        "emergency_contact_name": emp.emergency_contact_name,
        "emergency_phone": emp.emergency_phone,
        "is_active": emp.is_active
    }), 200

@app.route('/api/hr/employee/<string:id>', methods=['PUT'])
@jwt_required()
def update_employee(id):
    hr_id = get_jwt_identity()
    hr_user = User.query.get(hr_id)
    if not hr_user or hr_user.role not in ['HR', 'HR Manager']:
        return jsonify({"msg": "Unauthorized"}), 403

    emp = Employee.query.get(id)
    if not emp:
        return jsonify({"msg": "Employee not found"}), 404

    data = request.json
    try:
        if 'name' in data: emp.name = data['name']
        if 'phone' in data: emp.phone = data['phone']
        if 'department' in data: emp.department = data['department']
        if 'role' in data: emp.role = data['role']
        if 'reporting_manager' in data: emp.reporting_manager = data['reporting_manager']
        if 'salary' in data: emp.salary = data['salary']
        if 'joining_date' in data: emp.joining_date = datetime.datetime.strptime(data['joining_date'], '%Y-%m-%d').date()
        if 'employee_type' in data: emp.employee_type = data['employee_type']
        if 'id_type' in data: emp.id_type = data['id_type']
        if 'id_number' in data: emp.id_number = data['id_number']
        if 'bank_name' in data: emp.bank_name = data['bank_name']
        if 'account_number' in data: emp.account_number = data['account_number']
        if 'ifsc_code' in data: emp.ifsc_code = data['ifsc_code']
        if 'emergency_contact_name' in data: emp.emergency_contact_name = data['emergency_contact_name']
        if 'emergency_phone' in data: emp.emergency_phone = data['emergency_phone']
        if 'is_active' in data: emp.is_active = data['is_active']
        
        db.session.commit()
        return jsonify({"msg": "Employee updated successfully"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": str(e)}), 500

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
