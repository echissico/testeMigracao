rm -rf dist/

npm install

#mvn clean && mvn compile && mvn package -DskipTests=true

# HML
scp cedsif-mrnt-web/*.zip jbossadm@172.31.4.127:/opt/repositorios/MRNT

#prod
#scp cedsif-mrnt-web/*.zip delivery@192.168.1.64:/Delivery/MRNT
