-- Dbas1007 Team project !

CREATE DATABASE CarDealershipDB;
GO
USE CarDealershipDB;
GO

-- 1. Customer Table
CREATE TABLE Customer(
    CustomerID int Identity(1,1) Primary Key,
    FirstName varchar(50) NOT NULL,
    LastName varchar(50) NOT NULL,
    Email varchar(254) NOT NULL,
    Phone varchar(20),
    Address varchar(255)
)
GO

-- 2. Employee Table
CREATE TABLE Employee(
    EmployeeID int Identity(1,1) Primary Key,
    FirstName varchar(50) NOT NULL,
    LastName varchar(50) NOT NULL,
    Email varchar(254) NOT NULL,
    Commission int
)
GO

-- 3. Make Table
CREATE TABLE Make(
    MakeID int Identity(1,1) Primary Key,
    MakeName varchar(60) NOT NULL
)
GO

-- 4. ServiceType Table
CREATE TABLE ServiceType(
    ServiceTypeID int Identity(1,1) Primary Key,
    ServiceName varchar(100) NOT NULL,
    StandardCost int NOT NULL
)
GO

-- 5. Model Table
CREATE TABLE Model(
    ModelID int Identity(1,1) Primary Key,
    MakeID int NOT NULL,
    ModelName varchar(80) NOT NULL
)
GO

-- 6. Vehicle Table
CREATE TABLE Vehicle(
    VehicleID int Identity(1,1) Primary Key,
    ModelID int NOT NULL,
    VIN varchar(17) NOT NULL,
    Year int NOT NULL,
    Colour varchar(30),
    CurrentMileage int
)
GO

-- 7. Inventory Table
CREATE TABLE Inventory(
    InventoryID int Identity(1,1) Primary Key,
    VehicleID int NOT NULL,
    DateReceived date NOT NULL,
    AskingPrice int NOT NULL,
    Location varchar(100),
    Status varchar(20) NOT NULL
)
GO

-- 8. CustomerVehicle Table
CREATE TABLE CustomerVehicle(
    OwnershipID int Identity(1,1) Primary Key,
    CustomerID int NOT NULL,
    VehicleID int NOT NULL,
    DateAcquired date NOT NULL,
    DateReleased date
)
GO


-- 9. Sale Table
CREATE TABLE Sale(
    SaleID int Identity(1,1) Primary Key,
    CustomerID int NOT NULL,
    EmployeeID int NOT NULL,
    VehicleID int NOT NULL,
    SaleDate date NOT NULL,
    SalePrice int NOT NULL
)
GO


-- 10. ServiceAppointment Table
CREATE TABLE ServiceAppointment(
    AppointmentID int Identity(1,1) Primary Key,
    CustomerID int NOT NULL,
    VehicleID int NOT NULL,
    EmployeeID int NOT NULL,
    ServiceTypeID int NOT NULL,
    AppointmentDate date NOT NULL,
    Status varchar(20) NOT NULL,
    OdometerReading int,
    Cost int
)
GO

-- Foreign Key Relationships

-- Model and Make
ALTER TABLE Model
ADD CONSTRAINT FK_Model_Make
FOREIGN KEY (MakeID) REFERENCES Make(MakeID)
ON UPDATE CASCADE;
GO

-- Vehicle and Model
ALTER TABLE Vehicle
ADD CONSTRAINT FK_Vehicle_Model
FOREIGN KEY (ModelID) REFERENCES Model(ModelID)
ON UPDATE CASCADE;
GO

-- Inventory and Vehicle
ALTER TABLE Inventory
ADD CONSTRAINT FK_Inventory_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE;
GO


-- CustomerVehicle and Customer
ALTER TABLE CustomerVehicle
ADD CONSTRAINT FK_CustomerVehicle_Customer
FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)
ON UPDATE CASCADE;
GO

-- CustomerVehicle and Vehicle
ALTER TABLE CustomerVehicle
ADD CONSTRAINT FK_CustomerVehicle_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE;
GO

-- Sale and Customer
ALTER TABLE Sale
ADD CONSTRAINT FK_Sale_Customer
FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)
ON UPDATE CASCADE;
GO

-- Sale and Employee
ALTER TABLE Sale
ADD CONSTRAINT FK_Sale_Employee
FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID)
ON UPDATE CASCADE;
GO

-- Sale and Vehicle
ALTER TABLE Sale
ADD CONSTRAINT FK_Sale_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE;
GO

-- ServiceAppointment and Customer
ALTER TABLE ServiceAppointment
ADD CONSTRAINT FK_ServiceAppointment_Customer
FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)
ON UPDATE CASCADE;
GO

-- ServiceAppointment and Vehicle
ALTER TABLE ServiceAppointment
ADD CONSTRAINT FK_ServiceAppointment_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE;
GO

-- ServiceAppointment and Employee
ALTER TABLE ServiceAppointment
ADD CONSTRAINT FK_ServiceAppointment_Employee
FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID)
ON UPDATE CASCADE;
GO

-- ServiceAppointment and ServiceType
ALTER TABLE ServiceAppointment
ADD CONSTRAINT FK_ServiceAppointment_ServiceType
FOREIGN KEY (ServiceTypeID) REFERENCES ServiceType(ServiceTypeID)
ON UPDATE CASCADE;
GO


--Unique Constraint for VIN
ALTER TABLE Vehicle
ADD CONSTRAINT UC_Vehicle_VIN UNIQUE (VIN);
GO




-- 1. CustomerVehicle and Customer
ALTER TABLE CustomerVehicle
DROP CONSTRAINT FK_CustomerVehicle_Customer;
GO

ALTER TABLE CustomerVehicle
ADD CONSTRAINT FK_CustomerVehicle_Customer
FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)
ON UPDATE CASCADE ON DELETE CASCADE;
GO


-- 2. CustomerVehicle and Vehicle
ALTER TABLE CustomerVehicle
DROP CONSTRAINT FK_CustomerVehicle_Vehicle;
GO

ALTER TABLE CustomerVehicle
ADD CONSTRAINT FK_CustomerVehicle_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE ON DELETE CASCADE;
GO


-- 3. Inventory and Vehicle
ALTER TABLE Inventory
DROP CONSTRAINT FK_Inventory_Vehicle;
GO

ALTER TABLE Inventory
ADD CONSTRAINT FK_Inventory_Vehicle
FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID)
ON UPDATE CASCADE ON DELETE CASCADE;
GO