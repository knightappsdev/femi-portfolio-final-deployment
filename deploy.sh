#!/bin/bash

# Build the project
echo "Building the project..."
npm run build

# Create deployment package
echo "Creating deployment package..."
cd dist
zip -r ../portfolio-deployment.zip .
cd ..

echo "Deployment package created: portfolio-deployment.zip"
echo ""
echo "cPanel Deployment Instructions:"
echo "1. Login to your cPanel"
echo "2. Go to File Manager"
echo "3. Navigate to public_html directory"
echo "4. Upload portfolio-deployment.zip"
echo "5. Extract the zip file"
echo "6. Delete the zip file"
echo "7. Ensure .htaccess file is present"
echo ""
echo "Your portfolio is now ready for production!"
