# hoja de contacto barata: ver.sh <id> [cada_n_fotogramas=20] [escala=0.22] [frames]
cd ~/caluru-local/nube3d; S=/private/tmp/claude-501/s/196045136135/scratchpad/ver-$1; rm -rf $S; mkdir -p $S
[ "${BUNDLE:-1}" = 1 ] && npx remotion bundle src/reels.tsx --out-dir=$S/b --log=error >/dev/null
nice -n 15 npx remotion render ${BD:-$S/b} $1 $S/f --sequence --image-format=jpeg --every-nth-frame=${2:-20} --scale=${3:-0.22} ${4:+--frames=$4} --gl=angle --concurrency=1 --timeout=120000 --log=error 2>&1 | tail -5
n=$(ls $S/f | wc -l | tr -d ' '); ~/caluru-local/ffmpeg -y -loglevel error -pattern_type glob -i "$S/f/*.jpeg" -vf "tile=${COL:-10}x$(( (n+${COL:-10}-1)/${COL:-10} ))" -frames:v 1 $S/hoja.jpg; echo $S/hoja.jpg $n
