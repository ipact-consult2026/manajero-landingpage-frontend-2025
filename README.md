# Manajero Client Web Application

This project is the client side of the web application Manajero.
Production URL: http://185.192.96.18:32483/
This Angular application contains a home page that describes the software's mission, vision, values, and services. It also includes a page where users can send rental requests with the necessary information about their company and a page where they can register a new account.

# Table of Content
* [Contributors](#contributors)
* [Components](#components)
* [Services](#services)
* [Models](#models)
* [Installation](#installation)
* [Usage](#using-application)
    * [Running on local](#run_local)
    * [Running using docker](#run_docker)
* [License](#license)


## <a name="contributors"></a>Contributors

* [Mohamed Bader Moussa](https://www.linkedin.com/in/bader-moussa-a3230b1a1/)
* [Mariem Mnijli](https://www.linkedin.com/in/mariem-mnijli-0b8224227/)
* [Majdeddine Salem]()
* [Sahar Louati](https://www.linkedin.com/in/sahar-louati-56bbba158/)
* [Sami Boubahri](https://www.linkedin.com/in/boubahri-sami-516438195/)
* [Amel Yahyaoui](https://www.linkedin.com/in/amel-yahyaoui-777001199/)


## <a name="components"></a>Components

* The Manajero application contains the following components:

  * `home`: Displays the home page of the application, which includes details about the software's mission, vision, values, and services.
  * `rental-request`: Allows users to send a rental request with the necessary information about their company.
  * `register`: Allows users to register a new account.


## <a name="services"></a>Services

* The Manajero application contains the following services:

  * `auth`: Handles user authentication and authorization.
  * `rental-request`: Handles sending rental requests to the server.


## <a name="models"></a>Models

* The Manajero application contains the following models:

  * `authUser`: Represents a user of the application, with properties such as email, password, and role.
  * `rental-request`: Represents a rental request, with properties such as email, phoneNumber, company, matriculate, and country.


## <a name="installation"></a>Installation

* To install the Manajero application, follow these steps:

  * Clone this repository.
  * Navigate to the project directory in the terminal.
  * Run npm install to install the project's dependencies.


## <a name="using-application"></a>Usage

### <a name="run_local"></a>Running on local 
* To run the Manajero application, follow these steps:

  * Navigate to the project directory in the terminal.
  * Run ng serve to start a local development server.
  * Open your web browser and navigate to http://localhost:4201.

### <a name="run_docker"></a>Running using docker
* [Docker](https://www.docker.com) is an open platform for building, shipping and running distributed applications. Follow steps on the site to install docker based on your operating system.
* Run the individual image as below
    * Eureka server
        * docker run -d  ...
        * docker logs -f ...
        
* We also have a [docker-compose](https://docs.docker.com/compose/) file under `docker-orchestration/docker-compose` folder that can be used to start the container using `docker-compose up -d` command on the command prompt. 

* Access

You should be able to access the application from http://localhost:4201/.


## <a name="license"></a>License
* See the LICENSE file for more information.
