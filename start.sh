#!/bin/bash

# Podium Quick Start Script

echo "🚀 Starting Podium with Docker Compose..."
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🐳 Building and starting containers..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 3

# Check if services are running
if docker-compose ps | grep -q "podium-app.*Up"; then
    echo ""
    echo "✅ All services are running!"
    echo ""
    echo "📋 Service Details:"
    echo "   - App: http://localhost:3000"
    echo "   - MongoDB: localhost:27017"
    echo "   - Admin User: admin"
    echo "   - Admin Password: admin"
    echo ""
    echo "📖 View logs with: docker-compose logs -f"
    echo "🛑 Stop services with: docker-compose down"
else
    echo ""
    echo "⚠️  Services are starting. Check status with: docker-compose ps"
    echo "📋 View logs with: docker-compose logs -f"
fi
