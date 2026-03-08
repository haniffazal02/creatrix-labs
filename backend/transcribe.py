import whisper
import sys

model = whisper.load_model("base")

video_path = sys.argv[1]

result = model.transcribe(video_path)

print(result["text"])