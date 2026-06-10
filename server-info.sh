#!/bin/bash
echo "=========================================="
echo "   SERVER HARDWARE INFORMATION"
echo "=========================================="
echo ""

# ==== CPU INFO ====
echo "🧠 CPU Information:"
lscpu | grep -E 'Model name|Socket|Core|Thread|CPU\(s\)'
echo ""

# ==== MEMORY INFO ====
echo "💾 Memory (RAM) Information:"
free -h
echo ""

# ==== DISK INFO ====
echo "🗄️ Disk Information:"
lsblk -o NAME,SIZE,TYPE,MOUNTPOINT
echo ""

# ==== GPU INFO ====
echo "🎮 GPU Information:"
if command -v nvidia-smi &> /dev/null
then
    nvidia-smi --query-gpu=name,memory.total,memory.used,driver_version --format=csv
else
    echo "No NVIDIA GPU detected or nvidia-smi not installed."
fi
echo ""

# ==== OS INFO ====
echo "🧩 OS Information:"
cat /etc/os-release | grep -E 'PRETTY_NAME|VERSION='
echo ""

# ==== SYSTEM UPTIME ====
echo "⏱️ System Uptime:"
uptime -p
echo ""

# ==== LOAD AVERAGE ====
echo "📊 Load Average:"
uptime | awk -F'load average:' '{ print $2 }'
echo ""

# ==== NETWORK INTERFACES ====
echo "🌐 Network Interfaces:"
ip -br addr | awk '{print $1, $3}'
echo ""

echo "=========================================="
echo " Report generated on: $(date)"
echo "=========================================="
