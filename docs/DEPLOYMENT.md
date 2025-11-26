# Deployment Guide - Family Vet Clinic Landing Page

This guide will walk you through deploying your Family Vet Clinic landing page to Vercel using GitHub.

## Prerequisites

Before you begin, make sure you have:

- [x] Completed the website development
- [x] A GitHub account
- [x] A Vercel account (free tier is sufficient)
- [x] A Resend API key

## Step 1: Prepare Your Repository

### 1.1 Initialize Git Repository

If you haven't already, initialize a git repository in your project:

```bash
git init
```

### 1.2 Create `.gitignore`

Make sure you have a `.gitignore` file that includes:

```
# dependencies
/node_modules

# next.js
/.next/
/out/

# local env files
.env*.local
.env

# vercel
.vercel
```

**Important**: Never commit `.env.local` or any file containing your API keys!

### 1.3 Commit Your Code

```bash
git add .
git commit -m "Initial commit: Family Vet Clinic landing page"
```

## Step 2: Push to GitHub

### 2.1 Create a New GitHub Repository

1. Go to [GitHub](https://github.com/)
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., `family-vet-clinic`)
5. Choose visibility (Public or Private)
6. **Do NOT** initialize with README (you already have one)
7. Click "Create repository"

### 2.2 Connect Local Repository to GitHub

Copy the commands from GitHub and run them in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/family-vet-clinic.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 3: Set Up Resend

### 3.1 Get Your Resend API Key

1. Go to [Resend](https://resend.com/)
2. Sign up for a free account if you haven't already
3. Navigate to the "API Keys" section
4. Create a new API key
5. **Copy and save this key** - you'll need it for Vercel

### 3.2 (Optional) Verify Your Domain

For production use, you should verify a custom domain with Resend:

1. In Resend dashboard, go to "Domains"
2. Click "Add Domain"
3. Follow the DNS verification steps
4. Update the `from` address in `app/api/send-email/route.ts`:

```typescript
from: 'Family Vet Clinic <noreply@yourdomain.com>',
```

## Step 4: Deploy to Vercel

### 4.1 Create a Vercel Account

1. Go to [Vercel](https://vercel.com/)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account

### 4.2 Import Your Repository

1. From the Vercel dashboard, click "Add New..."
2. Select "Project"
3. Find your `family-vet-clinic` repository
4. Click "Import"

### 4.3 Configure Project Settings

Vercel will automatically detect that it's a Next.js project. 

**Framework Preset**: Next.js (should be auto-detected)

**Root Directory**: ./

**Build Command**: `next build` (default)

**Output Directory**: .next (default)

### 4.4 Add Environment Variables

Before deploying, add your environment variables:

1. In the "Environment Variables" section, add:

```
RESEND_API_KEY
```
Value: Your Resend API key from Step 3.1

```
NEXT_PUBLIC_CLINIC_EMAIL
```
Value: The email address where you want to receive appointment requests (e.g., `clinic@example.com`)

2. Make sure "Production", "Preview", and "Development" are all checked

### 4.5 Deploy

1. Click "Deploy"
2. Wait for the build to complete (usually 1-2 minutes)
3. Your site is now live! 🎉

Vercel will provide you with a URL like: `https://family-vet-clinic.vercel.app`

## Step 5: Configure Custom Domain (Optional)

### 5.1 Add Your Domain to Vercel

1. In your Vercel project, go to "Settings" → "Domains"
2. Enter your domain name (e.g., `familyvetclinic.ro`)
3. Click "Add"

### 5.2 Update DNS Records

Vercel will provide DNS records to add to your domain registrar:

**For Apex Domain (example.com):**
```
A Record: 76.76.21.21
```

**For WWW Subdomain:**
```
CNAME: cname.vercel-dns.com
```

### 5.3 Wait for DNS Propagation

DNS changes can take 24-48 hours to propagate globally, but often work within minutes.

## Step 6: Test Your Deployment

### 6.1 Test the Website

1. Visit your Vercel URL
2. Check that all sections load correctly
3. Test the navigation menu
4. Verify images are displaying

### 6.2 Test the Appointment Form

1. Fill out the appointment form
2. Click "Send"
3. Check that you receive an email at your clinic email address
4. Verify the success message displays

### 6.3 Test Responsive Design

1. Open the site on a mobile device or use browser DevTools
2. Test on different screen sizes
3. Ensure everything looks good and functions properly

## Step 7: Set Up Automatic Deployments

Good news! Automatic deployments are already configured. 

Every time you push changes to your `main` branch on GitHub:

1. Vercel will automatically detect the changes
2. Build and deploy the new version
3. Your site will be updated within minutes

To deploy changes:

```bash
git add .
git commit -m "Description of changes"
git push origin main
```

## Troubleshooting

### Build Fails

**Issue**: Build fails with TypeScript errors

**Solution**: Run `npm run build` locally first to catch errors before pushing

### Email Form Not Working

**Issue**: Form submission fails or emails aren't received

**Solutions**:
- Verify `RESEND_API_KEY` is correctly set in Vercel
- Check that the API key is valid in Resend dashboard
- Verify the "from" email address matches your verified domain
- Check Vercel logs for error messages

### Images Not Loading

**Issue**: Images show broken icons

**Solutions**:
- Verify images are in the `public` folder
- Check file paths are correct
- Ensure images were committed to GitHub
- Try clearing Vercel cache and redeploying

### Environment Variables Not Working

**Issue**: Environment variables seem to not be available

**Solutions**:
- Make sure you added them in Vercel dashboard
- Check that "Production" environment is selected
- Redeploy after adding variables
- For `NEXT_PUBLIC_` variables, rebuild is required

## Vercel Dashboard Features

### Deployment History

- View all past deployments
- Roll back to previous versions
- Compare changes between deployments

### Analytics (Free Tier)

- View page views
- Monitor performance metrics
- Track Core Web Vitals

### Logs

- View real-time logs
- Debug errors
- Monitor API calls

## Performance Optimization

### After Deployment, Check:

1. **Page Speed Insights**: https://pagespeed.web.dev/
2. **Vercel Analytics**: Built into dashboard
3. **Lighthouse Score**: Run in Chrome DevTools

### Optimization Tips:

- Images are automatically optimized by Next.js Image component
- Vercel's CDN handles caching automatically
- Consider adding more image optimization if needed

## Security Best Practices

1. **Never commit API keys** to GitHub
2. **Use environment variables** for all sensitive data
3. **Keep dependencies updated**: Run `npm audit` regularly
4. **Enable Vercel security features**: Two-factor authentication
5. **Monitor deployment logs** for unusual activity

## Backup Strategy

### Regular Backups

1. Your code is backed up on GitHub
2. Vercel keeps deployment history
3. Consider backing up:
   - Environment variables (store securely)
   - Custom domain configurations
   - Any custom Vercel settings

### Export Deployment

```bash
# Pull latest code from GitHub
git pull origin main

# Create a backup branch
git checkout -b backup-$(date +%Y%m%d)
git push origin backup-$(date +%Y%m%d)
```

## Updating the Site

### Content Updates

1. Edit the relevant component files
2. Commit and push changes
3. Vercel automatically deploys

### Adding New Features

1. Create a new branch: `git checkout -b feature/new-feature`
2. Make your changes
3. Test locally: `npm run dev`
4. Push to GitHub: `git push origin feature/new-feature`
5. Create a Pull Request on GitHub
6. Merge to main when ready
7. Vercel deploys automatically

## Monitoring

### What to Monitor

- **Uptime**: Use [Uptime Robot](https://uptimerobot.com/) (free)
- **Form Submissions**: Check email regularly
- **Error Logs**: Review Vercel logs weekly
- **Performance**: Check Vercel Analytics monthly

### Setting Up Alerts

Vercel Pro includes:
- Email alerts for deployment failures
- Performance alerts
- Custom webhook integrations

## Cost Considerations

### Vercel Free Tier Includes:

- ✅ Unlimited personal projects
- ✅ 100 GB bandwidth per month
- ✅ Automatic HTTPS
- ✅ Preview deployments
- ✅ Basic analytics

**This should be more than sufficient for a single landing page.**

### Resend Free Tier Includes:

- ✅ 3,000 emails per month
- ✅ 100 emails per day
- ✅ API access

**Perfect for appointment requests.**

### When to Upgrade

Consider upgrading if:
- Traffic exceeds 100 GB/month
- Need more than 3,000 emails/month
- Want advanced analytics
- Require team collaboration features

## Support Resources

### Documentation

- **Next.js**: https://nextjs.org/docs
- **Vercel**: https://vercel.com/docs
- **Resend**: https://resend.com/docs

### Getting Help

- **Vercel Discord**: https://vercel.com/discord
- **Next.js GitHub**: https://github.com/vercel/next.js
- **Resend Support**: support@resend.com

## Maintenance Schedule

### Weekly

- [ ] Check form submissions are working
- [ ] Review any error logs

### Monthly

- [ ] Update dependencies: `npm update`
- [ ] Review analytics
- [ ] Check page performance

### Quarterly

- [ ] Full security audit
- [ ] Content review and updates
- [ ] Performance optimization review

## Conclusion

Your Family Vet Clinic landing page is now live! 🎉

**Your deployment checklist:**

- [x] Code pushed to GitHub
- [x] Vercel project created
- [x] Environment variables configured
- [x] Site deployed and accessible
- [x] Form tested and working
- [x] Custom domain configured (optional)
- [x] Monitoring set up

For any issues or questions, refer to the troubleshooting section above or contact your development team.

---

**Last Updated**: November 26, 2025

