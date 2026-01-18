CREATE DATABASE swapmarket_db;

USE swapmarket_db;

CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name varchar(50),
    age varchar(10),
    gender varchar(20),
    user_name varchar(100),
    password varchar(150),
    profile_image longblob,
    phone varchar(15),
    state varchar(100),
    country varchar(100),
    landmark varchar(100),
    city  varchar(100),
    pincode varchar(10)
);

CREATE TABLE items(
    id INT PRIMARY KEY AUTO_INCREMENT,
    title varchar(100),
    descri text,
    buy_date datetime,
    user_id int ,
    imgs_list varchar(50),
    price int,
    views int,

    foreign KEY(user_id) references users(id) on delete cascade
);


CREATE TABLE requests(
    req_by int,
    req_on int,
    req_from int,
    accepted boolean,
    is_seen boolean,
    foreign key (req_by) references users(id) on delete cascade,
    foreign key (req_on) references items(id) on delete cascade,
    foreign key (req_from) references items(id) on delete cascade
);