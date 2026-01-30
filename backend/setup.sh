#!/bin/bash
# JNU AI Agent Setup Script

echo "🚀 JNU AI Execution Agent - Setup Guide"
echo "========================================"
echo ""

# 1. Check Python version
echo "1️⃣  Checking Python version..."
python3 --version || { echo "Python 3 not found"; exit 1; }
echo "✓ Python ready"
echo ""

# 2. Copy env file
echo "2️⃣  Setting up environment variables..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✓ Created .env file (edit with your credentials)"
else
    echo "✓ .env file already exists"
fi
echo ""

# 3. Verify dependencies
echo "3️⃣  Verifying dependencies..."
python3 -c "import fastapi; import pydantic; import sqlalchemy; print('✓ All core packages installed')" || { echo "Run: pip install -r requirements.txt"; exit 1; }
echo ""

# 4. Create database
echo "4️⃣  Initialize database (PostgreSQL required)..."
echo "   Set DATABASE_URL in .env, then run: python seed_data.py"
echo ""

echo "✅ Setup complete!"
echo ""
echo "📚 Next steps:"
echo "   1. Edit .env with PostgreSQL URL and OpenAI API key"
echo "   2. Run: python seed_data.py (after DB is ready)"
echo "   3. Run: python main.py"
echo "   4. Visit: http://localhost:8000/docs"
