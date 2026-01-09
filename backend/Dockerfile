FROM node:18
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install ALL dependencies (mongoose bhi include hoga)
RUN npm install

# Copy all files
COPY . .

# Verify mongoose installed
RUN npm list mongoose

EXPOSE 5000

CMD ["node", "server.js"]
