CREATE TABLE
    roles (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(20) NOT NULL UNIQUE
    );