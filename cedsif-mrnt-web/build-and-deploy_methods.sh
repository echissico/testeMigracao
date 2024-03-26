#!/bin/bash

APP_ENV="${1}"
TAG="v01.00.01"
TAG_VERSION="${APP_ENV}-$TAG"

re='^[0-9]+$'
re2='^[1-3]+$'
re3='^[0-8]+$'

#FUNCOES DE BUILD DE IMAGENS
build-mrnet-web-service () {
./build.sh ${TAG_VERSION} ${APP_ENV}
sleep 2
cd ../
}

# FUNCOES DE DEPLOY
deploy-mrnet-web-service ()
{
./deploy_web.sh ${UNIQUE_SERVER} ${MARATHON_CREDENTIALS} ${APP_ENV} ${TAG_VERSION}  ${API_BASE_URL} ${PORT}
sleep 15s
cd ../
}


build_function () {
echo "                                                    "
echo "# # #  MENU BUILD audit ambiente $ENVAPP        # # "
echo "#                Opcoes                           # "
echo "#  0 - BUILD DE MRNT WEB                          # "
echo "#  1 - VOLTAR PARA O MENU PRINCIPAL               # "
echo "# # # # # # # # # # # # # # # # # # # # # # # # # # "
echo "                                            "
echo "Introduza a opcao EX: 0 para BUILD DE TODOS MICROSERVIÇOS;1 para os BUILDes mrnet-web-service "
echo "                                            "

build_image=("build-mrnet-web-service" "menu")


read -a arr
echo "                                            "
                              if [ ! -z "${arr}" ]
                                then
                                    validacaobuild
                                else
                                     build_function
                              fi


menu
}

execucaodebuild ()
{
for elem in ${arr[@]}
                                          do
                                           echo "[$elem]-${build_image[$elem]}"
                                          done

                                          read -p "DESEJA CONTINUAR sim/nao : " resposta
                                             if [[ "${resposta}" = "sim" ]];
					         then

                                                  echo "                                                                                                       "
					   	  echo "####################################### Executando o build ############################################"
						      executabuild () {
                                                          for elem in ${arr[@]}
						             do
	                                                     ${build_image[$elem]}
						          done
                                                     }
                                                    echo "                                               "
						     executabuild
						    echo "                                               "
						    echo "#################################### FIM DA EXECUCAO DO build #########################################"
                                                 else

                                                    echo "                                                                                                       "
                                                    echo "################################## Foi Interrompida a execucao do build ################################";
				             fi

menu
}

deploy_function () {
echo "                                                     "
echo "# # #  MENU DEPLOY audit ambiente $ENVAPP        # # "
echo "#                Opcoes                            # "
echo "#  0 - DEPLOY MRNET WEB                            # "
echo "#  1 - VOLTAR PARA O MENU PRINCIPAL                # "
echo "# # # # # # # # # # # # # # # # # # # # # # # # #  # "
echo "                                            	     "
echo "Introduza a opcao EX: 0 para DEPLOY DE TODOS MICROSERVIÇOS;1 para os DEPLOY mrnet-web-service"
echo "                                            "

microservicos=("deploy-mrnet-web-service" "menu")

read -a arr
echo "                                            "
                              if [ ! -z "${arr}" ]
                                then
                                    validacaodeploy
                                else
                                     deploy_function
                              fi


menu
}

execucaodedeploy ()
{
for elem in ${arr[@]}
                                          do
                                           echo "[$elem]-${microservicos[$elem]}"
                                          done

                                          read -p "DESEJA CONTINUAR sim/nao: " resposta
                                             if [[ "${resposta}" = "sim" ]];
					         then

                                                  echo "                                                                                                       "
					   	  echo "####################################### Executando o deploy ############################################"
						      executadeploy () {
                                                          for elem in ${arr[@]}
						             do
	                                                     ${microservicos[$elem]}
						          done
                                                     }
						     executadeploy
						    echo "                                               "
						    echo "#################################### FIM DA EXECUCAO DO DEPLOY #########################################"
                                                 else

                                                    echo "                                                                                                       "
                                                    echo "################################## Foi Interrompida a execucao do deploy ################################";
				             fi

menu
}


menu()  {
echo "                                                                                                        "
echo "########################################################################################################"
echo "############################### MENU DE IMPLANTACAO ####################################################"
echo "########################################################################################################"
echo -e "QUE OPERAÇÃO PRETENDE EFECTUAR \n0-BUILD \n1-DEPLOY \n2-SAIR                                         "
echo "                                                                                                        "
read -p "ESCOLHA A OPÇÃO : " continuar
validacaoopcaomenu
echo "                                                                                                        "
}

menuescolha (){
if (( ${continuar} == 0 ))
    then
       build_function
fi
if ((${continuar} == 1 ))
    then
       deploy_function
fi
if ((${continuar} == 2 ))
   then
   exit;
fi
}

validacaoopcaomenu (){
while [ ! -z "${continuar}" ]
do
  if [[ ! ${continuar} =~ $re  ]]
    then
       echo "                                                      "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS E NÃO LETRAS "
       menu
    elif [[ ${continuar} =~ $re && ${continuar} -gt 2 ]]
       then
       echo "                                                          "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS NO INTERVALO 0-2 "
       menu
    else
    menuescolha
fi
done
}

validacaobuild (){
while [ ! -z "${arr}" ]
do
  if [[ ! ${arr} =~ $re  ]]
    then
       echo "                                                      "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS E NÃO LETRAS"
       build_function
    elif [[ ${arr} =~ $re &&  ${arr} -gt 2 ]]
       then
       echo "                                                      "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS NO INTERVALO 0-2 "
       build_function
else
execucaodebuild
fi
done
}

validacaodeploy (){
while [ ! -z "${arr}" ]
do
  if [[ ! ${arr} =~ $re  ]]
    then
       echo "                                                      "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS E NÃO LETRAS"
       deploy_function
    elif [[ ${arr} =~ $re &&  ${arr} -gt 9 ]]
       then
       echo "                                                      "
       echo "ALERTA !! OPÇÕES VÁLIDAS SOMENTE NÚMEROS NO INTERVALO 0-9 "
       deploy_function
else
execucaodedeploy
fi
done
}

runprogram (){
menu
}

runprogram

