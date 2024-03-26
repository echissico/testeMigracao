###############
# Run in NGINX #
################
FROM local:5000/nginx:1.16.1

## Copy our default nginx config
COPY ./config/nginx.conf /etc/nginx/conf.d/

## Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

#copy over the artifacts in dist folder to default nginx public folder
COPY ./dist/ /usr/share/nginx/html

#check the existence of base env
RUN grep -rlw --include="*.js" -e "API_BASE_URL" /usr/share/nginx/html

COPY ./config/start-nginx.sh /

RUN ls -ltr

CMD ["sh", "start-nginx.sh"]
