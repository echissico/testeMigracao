APP_ENV="${1}"

cp /opt/repositorios/configuration/MRNT/configuration-web-${APP_ENV}.sh configuration.sh 

cat configuration.sh  build-and-deploy_methods.sh > temporary_build-and-deploy.sh

chmod -R 777 *

./temporary_build-and-deploy.sh ${APP_ENV}

rm -rf configuration.sh
rm -rf temporary_build-and-deploy.sh


