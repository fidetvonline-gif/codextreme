-- CodeXtreme Academy MySQL Schema

CREATE TABLE IF NOT EXISTS settings (
    id VARCHAR(50) PRIMARY KEY,
    academy_name VARCHAR(255),
    support_email VARCHAR(255),
    phone1 VARCHAR(50),
    phone2 VARCHAR(50),
    address TEXT,
    paystack_public_key VARCHAR(255),
    bank_name VARCHAR(255),
    account_number VARCHAR(50),
    account_name VARCHAR(255),
    admin_password VARCHAR(255),
    hero_image TEXT,
    social_links JSON,
    color_scheme JSON,
    admission_open BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    duration VARCHAR(100),
    fee VARCHAR(50),
    level VARCHAR(50),
    mode VARCHAR(50),
    instructor VARCHAR(255),
    startDate VARCHAR(100),
    image TEXT,
    status ENUM('Draft', 'Published') DEFAULT 'Draft',
    curriculum JSON,
    requirements JSON,
    is_popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(50) UNIQUE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255),
    phone VARCHAR(50),
    course VARCHAR(100),
    status ENUM('Active', 'Inactive', 'Suspended') DEFAULT 'Active',
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enrollments (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36),
    course_id VARCHAR(36),
    progress INT DEFAULT 0,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Active', 'Completed', 'Dropped') DEFAULT 'Active',
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(50) PRIMARY KEY,
    student_id VARCHAR(36),
    amount DECIMAL(10, 2),
    purpose VARCHAR(255),
    status ENUM('Pending', 'Successful', 'Failed') DEFAULT 'Pending',
    method VARCHAR(50),
    reference VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS certificates (
    id VARCHAR(36) PRIMARY KEY,
    certificate_id VARCHAR(50) UNIQUE,
    student_name VARCHAR(255),
    course_name VARCHAR(255),
    student_id VARCHAR(36),
    course_id VARCHAR(36),
    issue_date DATE,
    grade VARCHAR(10),
    image_url TEXT,
    verification_url TEXT,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE IF NOT EXISTS lms_modules (
    id VARCHAR(36) PRIMARY KEY,
    course_id VARCHAR(36),
    title VARCHAR(255) NOT NULL,
    order_index INT,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS lms_lessons (
    id VARCHAR(36) PRIMARY KEY,
    module_id VARCHAR(36),
    title VARCHAR(255) NOT NULL,
    content TEXT,
    video_url TEXT,
    order_index INT,
    duration VARCHAR(50),
    is_preview BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (module_id) REFERENCES lms_modules(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS testimonials (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255),
    role VARCHAR(255),
    content TEXT,
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255),
    image_url TEXT,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    date DATE,
    time VARCHAR(50),
    location VARCHAR(255),
    type VARCHAR(50),
    status VARCHAR(50),
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leadership (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255),
    role VARCHAR(255),
    bio TEXT,
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    subject VARCHAR(255),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
