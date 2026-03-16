#!/bin/bash
source ~/.zshrc 2>/dev/null

API_KEY="${KIE_API_KEY}"
BASE_URL="https://api.kie.ai/api/v1/gpt4o-image"
OUTPUT_DIR="/Users/cpitt/version_2/rocket-clone/public/images"

mkdir -p "$OUTPUT_DIR"

# Submit all image generation tasks
declare -A TASKS

submit() {
  local name="$1"
  local prompt="$2"
  local size="$3"

  echo "Submitting: $name"
  local response=$(curl -s -X POST "$BASE_URL/generate" \
    -H "Authorization: Bearer $API_KEY" \
    -H "Content-Type: application/json" \
    -d "{\"prompt\": \"$prompt\", \"size\": \"$size\", \"isEnhance\": true, \"enableFallback\": true, \"fallbackModel\": \"FLUX_MAX\"}")

  local task_id=$(echo "$response" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('data',{}).get('taskId',''))" 2>/dev/null)

  if [ -n "$task_id" ] && [ "$task_id" != "" ]; then
    TASKS["$name"]="$task_id"
    echo "  -> Task ID: $task_id"
  else
    echo "  -> FAILED: $response"
  fi
  sleep 0.5
}

# Hero image
submit "hero" "A modern AI-powered app builder interface, dark theme with sleek code editor on the left and a live preview of a beautiful website on the right, futuristic neon purple and blue accents, clean UI design, professional software development tool screenshot" "3:2"

# Template preview
submit "template-preview" "A clean modern landing page template preview mockup, showing a SaaS website with hero section, features grid, and pricing cards, light theme, minimal design, viewed from a slight angle" "3:2"

# Testimonials background
submit "testimonials-bg" "Abstract cosmic gradient background, deep purple and blue tones blending together, subtle stars and nebula effects, soft and blurred, atmospheric and dreamy, wide format" "3:2"

# Footer background
submit "footer-bg" "Dark cosmic space themed background with deep purple and black gradients, scattered stars, subtle aurora-like light streaks, cinematic and expansive, bottom-heavy composition" "3:2"

# Footer mobile
submit "footer-mobile-bg" "Dark cosmic space themed vertical background, deep purple gradient fading to black, scattered stars, portrait orientation, atmospheric" "2:3"

# Avatars
submit "avatar-1" "Professional headshot photo of a young Asian woman, tech industry, confident smile, neutral background, studio lighting, modern style" "1:1"
submit "avatar-2" "Professional headshot photo of a European man in his 30s, developer look, casual shirt, friendly expression, neutral background" "1:1"
submit "avatar-3" "Professional headshot photo of an Indian man, business casual, warm smile, tech startup founder look, clean background" "1:1"
submit "avatar-4" "Professional headshot photo of a young Black woman, creative professional, modern hairstyle, confident expression, studio lighting" "1:1"
submit "avatar-5" "Professional headshot photo of a Middle Eastern man, tech professional, beard, glasses, smart casual, warm lighting" "1:1"
submit "avatar-6" "Professional headshot photo of a Latino man in his 40s, CTO look, professional attire, friendly expression, clean background" "1:1"
submit "avatar-7" "Professional headshot photo of a young white man, startup founder vibe, hoodie and casual, approachable smile, modern" "1:1"
submit "avatar-8" "Professional headshot photo of an East Asian man, software engineer, casual professional, glasses, neutral background" "1:1"
submit "avatar-9" "Professional headshot photo of a South Asian woman, product manager, business casual, confident pose, studio lighting" "1:1"
submit "avatar-10" "Professional headshot photo of a European woman in her 30s, designer aesthetic, creative look, modern background" "1:1"
submit "avatar-11" "Professional headshot photo of a Black man, tech entrepreneur, smart casual, warm smile, professional setting" "1:1"
submit "avatar-12" "Professional headshot photo of a young Southeast Asian man, developer, casual and modern, friendly expression, clean background" "1:1"

# Save task IDs
echo ""
echo "=== ALL TASK IDS ==="
for name in "${!TASKS[@]}"; do
  echo "$name=${TASKS[$name]}"
done

# Write task IDs to file for polling
> "$OUTPUT_DIR/task-ids.txt"
for name in "${!TASKS[@]}"; do
  echo "$name=${TASKS[$name]}" >> "$OUTPUT_DIR/task-ids.txt"
done

echo ""
echo "Task IDs saved to $OUTPUT_DIR/task-ids.txt"
echo "Total tasks submitted: ${#TASKS[@]}"
