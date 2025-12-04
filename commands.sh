# Build the image
docker build -t pawsome-shop .

# Run the container
docker run -p 8081:80 pawsome-shop