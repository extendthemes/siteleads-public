#!/bin/bash
# filepath: extract_licenses_advanced.sh

# Check if required tools are available
command -v jq >/dev/null 2>&1 || { echo "Error: jq is required but not installed. Install with: apt-get install jq"; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "Error: npm is required but not installed."; exit 1; }

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found in current directory"
    exit 1
fi

echo "Extracting license information from package.json dependencies..."
echo ""

# Function to get license info for a package
get_license_info() {
    local package_name="$1"

    # Get license info from npm
    local license_info=$(npm view "$package_name" license 2>/dev/null)
    local homepage=$(npm view "$package_name" homepage 2>/dev/null)

    if [ -n "$license_info" ]; then
        echo "*   $package_name"
        if [[ "$license_info" =~ ^[A-Z-]+$ ]]; then
            # Standard license format
            echo "    Licensed under the $license_info license (https://opensource.org/licenses/$license_info)"
        else
            # Non-standard license format
            echo "    Licensed under: $license_info"
        fi
        echo ""
    else
        echo "*   $package_name"
        echo "    License information not available"
        echo ""
    fi
}

# Get all dependencies and devDependencies
packages=$(jq -r '(.dependencies // {}) | keys[]' package.json 2>/dev/null | sort -u)

if [ -z "$packages" ]; then
    echo "No dependencies found in package.json"
    exit 1
fi

# Count total packages
total_packages=$(echo "$packages" | wc -l)
echo "Processing $total_packages packages..."
echo ""

# Process each package with progress indicator
counter=0
while IFS= read -r package; do
    ((counter++))
    # echo "[$counter/$total_packages] Processing: $package" >&2
    get_license_info "$package"
done <<< "$packages"

echo "License extraction complete." >&2
