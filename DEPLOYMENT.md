# Deployment Guide

Guide for deploying the e-commerce cart app to production.

## Deployment Options

### Option 1: Heroku (Recommended for Beginners)

#### Backend Deployment

1. **Install Heroku CLI**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name-backend
   ```

4. **Add MongoDB Atlas**
   ```bash
   # Sign up at https://www.mongodb.com/cloud/atlas
   # Create a cluster and get connection string
   heroku config:set MONGODB_URI="your-mongodb-atlas-uri"
   ```

5. **Deploy**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

#### Frontend Deployment

1. **Update API URL**
   
   Edit `frontend/src/services/api.js`:
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy to Netlify/Vercel**
   
   **Netlify:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```
   
   **Vercel:**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

4. **Set Environment Variable**
   ```bash
   # In Netlify/Vercel dashboard
   REACT_APP_API_URL=https://your-app-name-backend.herokuapp.com/api
   ```

---

### Option 2: AWS (Production-Grade)

#### Backend on AWS Elastic Beanstalk

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize EB**
   ```bash
   cd backend
   eb init
   ```

3. **Create Environment**
   ```bash
   eb create production
   ```

4. **Set Environment Variables**
   ```bash
   eb setenv MONGODB_URI="your-mongodb-uri"
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

#### Frontend on AWS S3 + CloudFront

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://your-bucket-name
   ```

3. **Upload Build**
   ```bash
   aws s3 sync build/ s3://your-bucket-name
   ```

4. **Enable Static Website Hosting**
   ```bash
   aws s3 website s3://your-bucket-name --index-document index.html
   ```

5. **Set Up CloudFront** (Optional but recommended)
   - Create CloudFront distribution
   - Point to S3 bucket
   - Enable HTTPS

---

### Option 3: DigitalOcean (VPS)

#### Setup Droplet

1. **Create Droplet**
   - Ubuntu 20.04 LTS
   - At least 1GB RAM
   - Enable SSH keys

2. **Connect to Droplet**
   ```bash
   ssh root@your-droplet-ip
   ```

3. **Install Dependencies**
   ```bash
   # Update system
   apt update && apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs
   
   # Install MongoDB
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   apt update
   apt install -y mongodb-org
   systemctl start mongod
   systemctl enable mongod
   
   # Install Nginx
   apt install -y nginx
   
   # Install PM2
   npm install -g pm2
   ```

#### Deploy Backend

1. **Clone Repository**
   ```bash
   cd /var/www
   git clone your-repo-url
   cd ecommerce-cart-app/backend
   ```

2. **Install Dependencies**
   ```bash
   npm install --production
   ```

3. **Configure Environment**
   ```bash
   nano .env
   # Add your environment variables
   ```

4. **Start with PM2**
   ```bash
   pm2 start server.js --name ecommerce-backend
   pm2 save
   pm2 startup
   ```

#### Deploy Frontend

1. **Build Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run build
   ```

2. **Configure Nginx**
   ```bash
   nano /etc/nginx/sites-available/ecommerce
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       root /var/www/ecommerce-cart-app/frontend/build;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

3. **Enable Site**
   ```bash
   ln -s /etc/nginx/sites-available/ecommerce /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

4. **Set Up SSL (Let's Encrypt)**
   ```bash
   apt install -y certbot python3-certbot-nginx
   certbot --nginx -d your-domain.com
   ```

---

### Option 4: Docker (Any Platform)

#### Create Dockerfiles

**Backend Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/ecommerce-cart
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

#### Deploy with Docker

```bash
docker-compose up -d
```

---

## Pre-Deployment Checklist

### Security

- [ ] Remove console.log statements
- [ ] Set secure CORS origins
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Implement input validation
- [ ] Add authentication (if needed)
- [ ] Set secure HTTP headers

### Performance

- [ ] Enable gzip compression
- [ ] Minify frontend assets
- [ ] Optimize images
- [ ] Add caching headers
- [ ] Use CDN for static assets
- [ ] Database indexing
- [ ] Connection pooling

### Monitoring

- [ ] Set up error logging (Sentry, LogRocket)
- [ ] Add analytics (Google Analytics)
- [ ] Monitor uptime (UptimeRobot)
- [ ] Database backups
- [ ] Performance monitoring (New Relic)

### Testing

- [ ] Test all API endpoints
- [ ] Test frontend on multiple browsers
- [ ] Test mobile responsiveness
- [ ] Load testing
- [ ] Security testing

---

## Environment Variables

### Production Backend (.env)

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your-production-mongodb-uri
CORS_ORIGIN=https://your-frontend-domain.com
```

### Production Frontend

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

---

## Post-Deployment

### Monitoring

1. **Set up monitoring**
   - Application logs
   - Error tracking
   - Performance metrics
   - Uptime monitoring

2. **Database backups**
   ```bash
   # MongoDB backup
   mongodump --uri="your-mongodb-uri" --out=/backup/$(date +%Y%m%d)
   ```

3. **SSL Certificate renewal**
   ```bash
   # Let's Encrypt auto-renewal
   certbot renew --dry-run
   ```

### Maintenance

1. **Update dependencies regularly**
   ```bash
   npm outdated
   npm update
   ```

2. **Monitor logs**
   ```bash
   # PM2 logs
   pm2 logs
   
   # Nginx logs
   tail -f /var/log/nginx/error.log
   ```

3. **Database maintenance**
   ```bash
   # MongoDB
   mongosh
   use ecommerce-cart
   db.stats()
   ```

---

## Rollback Strategy

### Quick Rollback

**Heroku:**
```bash
heroku rollback
```

**PM2:**
```bash
pm2 restart ecommerce-backend
```

**Git-based:**
```bash
git revert HEAD
git push
```

---

## Scaling Considerations

### Horizontal Scaling

- Use load balancer (Nginx, AWS ELB)
- Multiple backend instances
- Session management (Redis)
- Database replication

### Vertical Scaling

- Increase server resources
- Optimize database queries
- Add caching layer (Redis)
- CDN for static assets

---

## Cost Estimates

### Free Tier Options

- **Heroku**: Free dyno (sleeps after 30 min)
- **MongoDB Atlas**: 512MB free tier
- **Netlify**: 100GB bandwidth/month
- **Vercel**: Unlimited personal projects

### Paid Options

- **DigitalOcean**: $5-10/month droplet
- **AWS**: ~$20-50/month (small setup)
- **Heroku**: $7/month hobby dyno
- **MongoDB Atlas**: $9/month shared cluster

---

## Support & Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [AWS Documentation](https://docs.aws.amazon.com/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
