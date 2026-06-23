FROM node:20-alpine
WORKDIR /usr/src/app
COPY backend/package.json backend/package-lock.json* ./
RUN npm install --production
COPY backend ./
EXPOSE 5000
CMD ["npm", "run", "start"]
