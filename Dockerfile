# Descarga de la imaxe de Node.js
FROM node:14

# Crear direutoriu del serviciu dientru del contenedor
WORKDIR /usr/src/service

# Copiar el códigu del serviciu al direutoriu anterior
COPY . .

# Instalar dependencies
RUN npm install

# Arrancar el serviciu
CMD node index.js