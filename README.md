# Muhammed Murshid P — Cloud & DevOps Portfolio

A static, production-ready personal portfolio website for **Muhammed Murshid P** (Aspiring Cloud & DevOps Engineer), built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript**.

- **Zero backend / zero database**
- **Zero Node.js / npm / build tools**
- **Ready for direct static hosting with Nginx on AWS EC2 (Ubuntu Linux, `t3.micro`)**

---

## Folder Structure

```text
murshid-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── favicon.svg
│   ├── profile.png
│   ├── project-whitecard.png
│   └── project-hospital.png
├── assets/
│   └── Murshid_CV.pdf
└── README.md
```

---

## Customizing Your Profile Links & Files

1. **GitHub & LinkedIn URLs**:
   - Open `index.html` and replace the `href` values on `#github-link` and `#linkedin-link` (and remove `data-placeholder="true"`), **or** set `PROFILE_LINKS.github` and `PROFILE_LINKS.linkedin` at the top of `js/script.js`.
2. **CV PDF**:
   - Replace `assets/Murshid_CV.pdf` with your latest resume PDF if desired (keep the same filename so the **Download CV** button continues to work seamlessly).
3. **Profile Image**:
   - Replace `images/profile.png` if you wish to use a personal photograph instead of the included abstract cloud technology illustration.

---

## Deploying to AWS EC2 (Ubuntu + Nginx)

### 1. Upload Website Files Using MobaXterm

1. Open **MobaXterm** and connect to your Ubuntu EC2 instance via **SSH** (using your `.pem` key and username `ubuntu`).
2. In the left **SFTP sidebar** of MobaXterm, navigate to `/home/ubuntu/`.
3. Drag and drop your local `murshid-portfolio` folder into `/home/ubuntu/` so the files are uploaded to `/home/ubuntu/murshid-portfolio`.

### 2. Copy the Files to `/var/www/murshid-portfolio`

Run these commands on your EC2 terminal:

```bash
sudo mkdir -p /var/www/murshid-portfolio
sudo cp -r /home/ubuntu/murshid-portfolio/* /var/www/murshid-portfolio/
```

### 3. Set Correct Permissions

Ensure Nginx (`www-data`) can read and serve all static files and directories:

```bash
sudo chown -R www-data:www-data /var/www/murshid-portfolio
sudo find /var/www/murshid-portfolio -type d -exec chmod 755 {} \;
sudo find /var/www/murshid-portfolio -type f -exec chmod 644 {} \;
```

### 4. Create the Nginx Server Configuration

Create a new Nginx site configuration file:

```bash
sudo nano /etc/nginx/sites-available/murshid-portfolio
```

Paste the following configuration:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name _;

    root /var/www/murshid-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(css|js|png|jpg|jpeg|webp|svg|ico|pdf)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
}
```

Enable the site configuration and remove the default site link if it also listens on port 80 with `default_server`:

```bash
sudo ln -sf /etc/nginx/sites-available/murshid-portfolio /etc/nginx/sites-enabled/murshid-portfolio
sudo rm -f /etc/nginx/sites-enabled/default
```

### 5. Test and Reload Nginx

Validate the Nginx syntax before reloading:

```bash
sudo nginx -t
```

If `syntax is ok` and `test is successful` appear, reload Nginx:

```bash
sudo systemctl reload nginx
```

### 6. Configure AWS Security Group (Port 80)

To view your website from the internet, your EC2 instance's **AWS Security Group** must allow inbound HTTP traffic:

1. Open the **AWS Management Console** → **EC2** → **Instances**.
2. Select your instance → open the **Security** tab → click your **Security Group**.
3. Click **Edit inbound rules** → **Add rule**:
   - **Type:** `HTTP`
   - **Protocol:** `TCP`
   - **Port range:** `80`
   - **Source:** `Anywhere-IPv4` (`0.0.0.0/0`) (and optionally `::/0` for IPv6)
4. Click **Save rules**.

### 7. Open Your Website

Visit your EC2 **Public IPv4 address** in any browser:

```text
http://<YOUR-EC2-PUBLIC-IPV4>
```

### 8. Note on HTTPS (Port 443)

- Port `80` serves unencrypted **HTTP** traffic.
- Enabling **HTTPS** requires pointing a domain name to your EC2 public IP, installing an SSL/TLS certificate (for example via **Let's Encrypt / Certbot** with `sudo certbot --nginx`), and allowing inbound **HTTPS (port 443)** in your AWS Security Group.
