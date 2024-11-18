# cedsif-sinem-api

Implementação da API backend do Sistema de Negociação de Mercadorias (SINEM) para a Bolsa de Mercadorias de Moçambique (BMM)

# 1 - Download and install latest version of the folowing tools:
	- Git                 https://git-scm.com/downloads
	- NodeJS              https://nodejs.org/en/download/
	- PostgreSQL          https://www.postgresql.org/download/
	- Eclipse STS        	https://spring.io/tools
	- Visual Studio Code  https://code.visualstudio.com/download
	- Postman 			https://www.getpostman.com/downloads/

# 2 - Create the database (use psql client or pgadmin app)

	postgres=# CREATE ROLE sinemuser WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE INHERIT NOREPLICATION CONNECTION LIMIT -1 PASSWORD 'sinemuser!';
    postgres=# CREATE DATABASE sinem_db WITH  OWNER = sinemuser ENCODING = 'UTF8' CONNECTION LIMIT = -1;

# 3 - login in <sinem_db> with postgres user (use psql client or pgadmin app)
	sinemdb=# CREATE SCHEMA sinem_data  AUTHORIZATION sinemuser;
    sinemdb=# GRANT ALL ON SCHEMA sinem_data TO sinemuser;

# 4 - Clone a git repository (master branch)
	$ cd /opt/dev/workspace
	$ git clone https://gitlab.com/cedsif/cedsif-sinem-api.git
	
# 5 - Run table creation and initialization ordered scripts on <sinem_db>. 
	Pick from /opt/dev/workspace/cedsif-sinem-api/etc/scripts/*.sql
	
	$ cd /opt/dev/workspace/cedsif-sinem-api/etc/scripts/
	$ psql -h localhost -d sinem_db -U sinemuser -f V000__create_schema_and_tables.sql
	$ psql -h localhost -d sinem_db -U sinemuser -f V001__Insert_initial_data.sql
	
# 6 - On STS Run spring boot application in debug mode with profile prod

# 7 - Run REST tests from Postman. 
	Pick script from /opt/dev/workspace/cedsif-sinem-api/etc/docs/sinem.postman 

# 8 - Download and Install JMS Broker ActiveMQ Artemis
	https://activemq.apache.org/components/artemis/download/
	http://activemq.apache.org/components/artemis/documentation/
	
	- after download the zip file extract to your favorite directory (/opt/dev/servers/apache-artemis-2.11.0)
	
	$ cd /opt/dev/servers/apache-artemis-2.11.0/bin
	$ artemis create cedsif-sinem-artemis-instace
	
	- username:artemis
	- password:artemis
	
	- create audit Queue on the new instance created
	- edit configuration file /opt/dev/servers/apache-artemis-2.11.0/bin/cedsif-sinem-artemis-instace/etc/broker.xml 
	...
	<addresses>
		...
		 <address name="AuditQueue">
            <anycast>
               <queue name="AuditQueue" />
            </anycast>
         </address>
         <address name="EmailQueue">
            <anycast>
               <queue name="EmailQueue" />
            </anycast>
         </address>
         <address name="NotificationQueue">
            <anycast>
               <queue name="NotificationQueue" />
            </anycast>
         </address>
         <address name="BmmCorrector">
            <anycast>
               <queue name="BmmCorrector" />
            </anycast>
         </address>
          <address name="BmmCorrectorList">
            <anycast>
               <queue name="BmmCorrectorList" />
            </anycast>
         </address>
         <address name="SinemCorrector">
            <anycast>
               <queue name="SinemCorrector" />
            </anycast>
         </address>
         <address name="RegisterCorrector">
            <anycast>
               <queue name="RegisterCorrector" />
            </anycast>
         </address>
         <address name="ProposalQueue">
            <anycast>
               <queue name="ProposalQueue" />
            </anycast>
         </address> 
         <address name="BidQueue">
            <anycast>
               <queue name="BidQueue" />
            </anycast>
         </address> 
         <address name="LotQueue">
            <anycast>
               <queue name="LotQueue" />
            </anycast>
         </address> 
         <address name="SinemAuctionParticipation">
            <anycast>
               <queue name="SinemAuctionParticipation" />
            </anycast>
         </address> 
         <address name="BankAuctionParticipation">
            <anycast>
               <queue name="BankAuctionParticipation" />
            </anycast>
         </address> 
         <address name="BankCancelAuctionParticipation">
            <anycast>
               <queue name="BankCancelAuctionParticipation" />
            </anycast>
         </address> 
         <address name="SinemCancelAuctionParticipation">
            <anycast>
               <queue name="SinemCancelAuctionParticipation" />
            </anycast>
         </address> 
         <address name="NegotiationQueue">
            <anycast>
               <queue name="NegotiationQueue" />
            </anycast>
         </address>
         <address name="SinemNegotiation">
            <anycast>
               <queue name="SinemNegotiation" />
            </anycast>
         </address>
         <address name="BmmNegotiation">
            <anycast>
               <queue name="BmmNegotiation" />
            </anycast>
         </address>
          <address name="SinemDebitNote">
            <anycast>
               <queue name="SinemDebitNote" />
            </anycast>
         </address>
          <address name="BankDebitNote">
            <anycast>
               <queue name="BankDebitNote" />
            </anycast>
         </address>
          <address name="SinemCertificate">
            <anycast>
               <queue name="SinemCertificate" />
            </anycast>
         </address>
          <address name="OrderProduct">
            <anycast>
               <queue name="OrderProduct" />
            </anycast>
         </address>
    </addresses>
	
	$ cd /opt/dev/servers/apache-artemis-2.11.0/bin/cedsif-sinem-artemis-instace/bin
	$ artemis run
		
	- Monitor you queue on console (http://localhost:8161/console)
	
	- Test sending AuditData with the rest resource /samples/audit using postman
	
	
	