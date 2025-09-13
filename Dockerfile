## ÉTAPE 1 : IMAGE MULTI-STAGE
FROM node:18-alpine AS builder
FROM nginx:alpine AS runner
## ÉTAPE 2 : STAGE BUILD
- Copier package.json et installer dépendances
- Copier code source et construire avec npm run build
- Next.js génère un dossier "out" avec les fichiers statiques
## ÉTAPE 3 : STAGE PRODUCTION<br>
- Copier les fichiers du dossier "out" vers /usr/share/nginx/html
- Configurer Nginx pour servir les fichiers statiques
- Exposer le port 80
## ÉTAPE 4 : DOCKERFILE COMPLET
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
FROM nginx:alpine AS runner<br>
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
