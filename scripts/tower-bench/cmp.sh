cd /home/claude/m5; bash build.sh || exit 1; export NODE_PATH=$(npm root -g); L=(${S:-888-brickell-by-dolce-gabbana ora-by-casa-tua 130-biscayne-boulevard cipriani-residences-miami okan-tower})
A=(); for s in "${L[@]}"; do A+=("n_$s|slug=$s&v=new&w=460&h=1000&az=${AZ:-28}&el=${EL:-5}&${X}"); done; node shot.js "${A[@]}"
python3 -c "
import sys
from PIL import Image
S=Image.new('RGB',(2300,1000),'#dfe6ea')
for i,s in enumerate(sys.argv[2:]):
  m=Image.open(f'out/n_{s}.png').convert('RGBA');S.paste(m,(i*460,0),m)
S.save(sys.argv[1])" ${O:-five.png} "${L[@]}"
