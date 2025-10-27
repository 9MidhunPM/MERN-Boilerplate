# 🔧 TROUBLESHOOTING GUIDE

## Common Issues and Solutions

---

## 🚨 Backend Issues

### Issue: "Cannot find module 'express'"

**Problem**: Dependencies not installed

**Solution**:
```bash
cd backend
npm install
```

---

### Issue: "MongoDB connection error"

**Problem**: MongoDB not running or wrong connection string

**Solutions**:

1. **Check MongoDB is running** (Windows):
   - Press `Win + R`, type `services.msc`
   - Find "MongoDB Server"
   - Make sure it's running

2. **Start MongoDB manually**:
   ```bash
   mongod
   ```

3. **Check connection string** in `backend/.env`:
   ```env
   # Local MongoDB
   MONGODB_URI=mongodb://localhost:27017/mern_crud
   ```

---

### Issue: "Port 5000 is already in use"

**Problem**: Another app is using port 5000

**Solution 1** - Change port in `backend/.env`:
```env
PORT=5001
```

**Solution 2** - Kill process using port 5000:
```bash
# Find process
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

---

### Issue: "ValidationError: Item validation failed"

**Problem**: Required fields missing or invalid data

**Solution**:
- Check all required fields in model have values
- Check data types match (string vs number)
- Check enum values are correct
- Look at the error message for specific field

---

## 🎨 Frontend Issues

### Issue: "Failed to fetch" or "Network Error"

**Problem**: Cannot connect to backend

**Solutions**:

1. **Check backend is running**:
   - Open http://localhost:5000 in browser
   - Should see "MERN CRUD API is running!"

2. **Check frontend .env**:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Check CORS** in `backend/server.js`:
   ```javascript
   app.use(cors());  // Should be present
   ```

---

### Issue: "npm ERR! code ENOENT"

**Problem**: Dependencies not installed

**Solution**:
```bash
cd frontend
npm install
```

---

### Issue: "Cannot GET /"

**Problem**: Vite dev server not running

**Solution**:
```bash
cd frontend
npm run dev
```

---

### Issue: Form not submitting

**Problem**: JavaScript errors or validation issues

**Solutions**:

1. **Open browser console** (F12)
   - Look for red error messages

2. **Check form validation**:
   - All required fields filled?
   - Data types correct?

3. **Check network tab**:
   - Is POST request being sent?
   - What's the response?

---

## 🗄️ Database Issues

### Issue: "Collection doesn't exist"

**Problem**: No data in database yet

**Solution**: This is normal! Create your first item and collection will be created automatically.

---

### Issue: "Duplicate key error"

**Problem**: Trying to insert duplicate unique field

**Solution**:
- Check if field has `unique: true` in model
- Remove duplicate data
- Or remove `unique` constraint if not needed

---

## 🌐 General Issues

### Issue: "Module not found"

**Problem**: Package not installed or wrong import

**Solutions**:

1. **Reinstall all dependencies**:
   ```bash
   # Backend
   cd backend
   rmdir /s /q node_modules
   npm install

   # Frontend  
   cd frontend
   rmdir /s /q node_modules
   npm install
   ```

2. **Check import paths**:
   ```javascript
   // Correct
   import ItemForm from './components/ItemForm';
   
   // Wrong
   import ItemForm from './ItemForm';  // Missing path
   ```

---

### Issue: Changes not reflecting

**Problem**: Browser cache or server not restarted

**Solutions**:

1. **Hard refresh browser**:
   - Chrome/Edge: `Ctrl + Shift + R`
   - Firefox: `Ctrl + F5`

2. **Restart dev server**:
   - Stop server: `Ctrl + C`
   - Start again: `npm run dev`

3. **Clear browser cache**:
   - Chrome: Settings → Privacy → Clear browsing data

---

## 🔍 Debugging Tools

### Backend Debugging

1. **Add console.logs**:
   ```javascript
   console.log('Request body:', req.body);
   console.log('Item created:', item);
   ```

2. **Check terminal output**:
   - Look for error messages
   - Check API requests

3. **Test with Postman**:
   - Install Postman
   - Test API endpoints directly
   - POST to http://localhost:5000/api/items

---

### Frontend Debugging

1. **Browser Console** (F12):
   ```javascript
   console.log('Form data:', formData);
   console.log('Items:', items);
   ```

2. **React Developer Tools**:
   - Install React DevTools extension
   - Inspect component state

3. **Network Tab**:
   - Open DevTools → Network
   - See all API requests
   - Check request/response data

---

## 🛠️ Quick Fixes

### "Nothing happens when I click submit"

**Check**:
1. Form has `onSubmit` handler
2. Submit button is inside `<form>` tag
3. Button type is "submit"
4. No JavaScript errors in console

---

### "Items not displaying"

**Check**:
1. Backend is returning data (check Network tab)
2. `items` array has data (`console.log(items)`)
3. Map function is correct
4. No conditional rendering hiding items

---

### "Edit not working"

**Check**:
1. Item ID is being passed correctly
2. Form is populated with item data
3. PUT request is being sent (Network tab)
4. Backend update controller is working

---

### "Delete not working"

**Check**:
1. Confirmation dialog appears
2. DELETE request sent (Network tab)
3. Item ID is correct
4. Backend delete controller is working

---

## 📋 Pre-Flight Checklist

Before running the app, ensure:

- [ ] Node.js installed (`node --version`)
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`frontend/node_modules` exists)
- [ ] Backend `.env` file exists with MongoDB URI
- [ ] Frontend `.env` file exists with API URL
- [ ] No other apps using port 5000 or 3000

---

## 🔄 Reset Everything

If all else fails, complete reset:

```bash
# 1. Stop all servers (Ctrl + C)

# 2. Delete all node_modules and package-lock
cd backend
rmdir /s /q node_modules
del package-lock.json

cd ../frontend
rmdir /s /q node_modules  
del package-lock.json

# 3. Reinstall everything
cd ../backend
npm install

cd ../frontend
npm install

# 4. Verify .env files exist
# backend/.env
# frontend/.env

# 5. Start MongoDB

# 6. Start servers
cd ../backend
npm start

# In new terminal:
cd frontend
npm run dev
```

---

## 🆘 Still Not Working?

### Checklist:

1. ✅ MongoDB running?
2. ✅ Backend server started?
3. ✅ Frontend dev server started?
4. ✅ Browser console shows no errors?
5. ✅ Network tab shows successful requests?
6. ✅ .env files created from .env.example?

### Get Help:

- Check error message carefully
- Google the specific error
- Check MongoDB logs
- Check browser console
- Check terminal output

---

## 💡 Prevention Tips

1. **Always check console first** - Most issues show errors there
2. **Use git** - Commit working code, easy to revert
3. **Test incrementally** - Test after each change
4. **Keep backups** - Copy working version before major changes
5. **Read error messages** - They usually tell you exactly what's wrong

---

## 📊 Health Check Commands

```bash
# Check Node.js version
node --version

# Check npm version  
npm --version

# Check MongoDB status
mongo --version

# Test backend API
# Open in browser: http://localhost:5000

# Check what's running on port 5000
netstat -ano | findstr :5000

# Check what's running on port 3000  
netstat -ano | findstr :3000
```

---

Remember: **90% of issues are solved by:**
1. Checking console errors
2. Restarting servers
3. Reinstalling dependencies
4. Verifying .env files

Good luck! 🍀
