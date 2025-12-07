import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Eye, Camera, Image, Scan, Layers, Cpu, Sparkles, Box, ArrowRight, CheckCircle } from 'lucide-react';

const tensorFlowVisionCode = `// TensorFlow.js Image Classification (Browser)

import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

// Load pre-trained MobileNet model
const model = await mobilenet.load({
  version: 2,
  alpha: 1.0, // 1.0 = full model, 0.25 = lightweight
});

// Classify an image
async function classifyImage(imageElement: HTMLImageElement) {
  const predictions = await model.classify(imageElement, 5);
  
  return predictions.map(p => ({
    className: p.className,
    probability: (p.probability * 100).toFixed(2) + '%',
  }));
  // [{ className: 'golden retriever', probability: '89.45%' }]
}

// Real-time webcam classification
async function classifyWebcam(videoElement: HTMLVideoElement) {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  videoElement.srcObject = stream;
  
  const classify = async () => {
    if (videoElement.readyState === 4) {
      const predictions = await model.classify(videoElement);
      console.log('Live prediction:', predictions[0]);
    }
    requestAnimationFrame(classify);
  };
  
  classify();
}`;

const pythonVisionCode = `# PyTorch Computer Vision Pipeline

import torch
import torchvision.transforms as T
from torchvision.models.detection import fasterrcnn_resnet50_fpn_v2
from PIL import Image

# Object Detection with Faster R-CNN
model = fasterrcnn_resnet50_fpn_v2(pretrained=True)
model.eval()

# Preprocessing transform
transform = T.Compose([
    T.ToTensor(),
    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

def detect_objects(image_path: str) -> list[dict]:
    """Detect objects in an image with bounding boxes."""
    image = Image.open(image_path).convert('RGB')
    image_tensor = transform(image).unsqueeze(0)
    
    with torch.no_grad():
        predictions = model(image_tensor)[0]
    
    results = []
    for box, label, score in zip(
        predictions['boxes'], 
        predictions['labels'], 
        predictions['scores']
    ):
        if score > 0.7:  # Confidence threshold
            results.append({
                'label': COCO_CLASSES[label],
                'confidence': f"{score:.2%}",
                'bbox': box.tolist(),  # [x1, y1, x2, y2]
            })
    
    return results

# Image Segmentation with SAM (Segment Anything)
from segment_anything import sam_model_registry, SamPredictor

sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h.pth")
predictor = SamPredictor(sam)

def segment_image(image_path: str, point_coords: list):
    """Segment objects with point prompts."""
    image = cv2.imread(image_path)
    predictor.set_image(image)
    
    masks, scores, _ = predictor.predict(
        point_coords=np.array(point_coords),
        point_labels=np.array([1] * len(point_coords)),
        multimask_output=True,
    )
    
    return masks[np.argmax(scores)]  # Best mask`;

interface CVTask {
  name: string;
  accuracy: number;
  icon: React.ReactNode;
}

export default function Slide171({ isActive }: { isActive: boolean }) {
  const [scanProgress, setScanProgress] = useState(0);
  const [detectedObjects, setDetectedObjects] = useState<string[]>([]);

  useEffect(() => {
    if (!isActive) {
      setScanProgress(0);
      setDetectedObjects([]);
      return;
    }

    const objects = ['person', 'laptop', 'coffee cup', 'keyboard', 'monitor', 'chair'];
    let index = 0;

    const scanInterval = setInterval(() => {
      setScanProgress(prev => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(scanInterval);
          return 100;
        }
        return next;
      });
    }, 50);

    const detectInterval = setInterval(() => {
      if (index < objects.length) {
        setDetectedObjects(prev => [...prev, objects[index]]);
        index++;
      } else {
        clearInterval(detectInterval);
      }
    }, 500);

    return () => {
      clearInterval(scanInterval);
      clearInterval(detectInterval);
    };
  }, [isActive]);

  const cvTasks: CVTask[] = [
    { name: 'Classification', accuracy: 97.8, icon: <Image className="w-4 h-4" /> },
    { name: 'Detection', accuracy: 94.2, icon: <Scan className="w-4 h-4" /> },
    { name: 'Segmentation', accuracy: 91.5, icon: <Layers className="w-4 h-4" /> },
    { name: 'OCR', accuracy: 99.1, icon: <Eye className="w-4 h-4" /> },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Image Classification, Object Detection & Segmentation">
        Computer Vision
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* TensorFlow.js */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Camera className="w-4 h-4 text-blue-400" />
            Browser Vision (TensorFlow.js)
          </h4>
          <CodeBlock code={tensorFlowVisionCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* PyTorch */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-orange-400" />
            Python Vision (PyTorch)
          </h4>
          <CodeBlock code={pythonVisionCode} language="python" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Object Detection Demo */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Scan className="w-4 h-4 text-violet-400" />
                Object Detection Visualization
              </h5>

              <div className="relative rounded-lg bg-gray-900/50 h-[150px] overflow-hidden">
                {/* Scanning animation */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent"
                  animate={{
                    top: [`${scanProgress}%`, `${Math.min(scanProgress + 2, 100)}%`],
                  }}
                  transition={{ duration: 0.05 }}
                />

                {/* Detected objects with bounding boxes */}
                <div className="absolute inset-4 grid grid-cols-3 gap-4">
                  {detectedObjects.map((obj, i) => (
                    <motion.div
                      key={obj}
                      className="relative border-2 border-green-400 rounded-lg p-2"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="absolute -top-2 left-1 px-1 bg-green-500 rounded text-[8px] text-white font-bold">
                        {obj}
                      </div>
                      <div className="absolute -top-2 right-1 px-1 bg-violet-500 rounded text-[8px] text-white">
                        {(95 - i * 3).toFixed(0)}%
                      </div>
                      <motion.div
                        className="w-full h-full bg-white/5 rounded"
                        animate={{ backgroundColor: ['rgba(255,255,255,0.05)', 'rgba(34,197,94,0.1)', 'rgba(255,255,255,0.05)'] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Scan progress */}
                <div className="absolute bottom-2 left-4 right-4 h-1 bg-white/10 rounded-full">
                  <motion.div
                    className="h-full bg-green-500 rounded-full"
                    animate={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>

              {/* CV Task Performance */}
              <div className="mt-4 grid grid-cols-4 gap-3">
                {cvTasks.map((task, i) => (
                  <motion.div
                    key={task.name}
                    className="p-3 rounded-lg bg-white/5 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex justify-center mb-2 text-violet-400">
                      {task.icon}
                    </div>
                    <div className="text-[10px] font-semibold text-white/80">{task.name}</div>
                    <div className="mt-1">
                      <motion.div
                        className="text-lg font-bold text-matrix-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 + i * 0.1 }}
                      >
                        {task.accuracy}%
                      </motion.div>
                    </div>
                    <div className="text-[8px] text-white/40">SOTA Accuracy</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CV Models */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-pink-400" />
                Popular Models
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'YOLO v8', task: 'Detection', speed: 'Fast' },
                  { name: 'ResNet-50', task: 'Classification', speed: 'Medium' },
                  { name: 'SAM', task: 'Segmentation', speed: 'Slow' },
                  { name: 'CLIP', task: 'Multimodal', speed: 'Medium' },
                  { name: 'EfficientNet', task: 'Classification', speed: 'Fast' },
                  { name: 'Detectron2', task: 'Detection', speed: 'Medium' },
                ].map((model, i) => (
                  <motion.div
                    key={model.name}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div>
                      <div className="text-[10px] font-semibold text-white/80">{model.name}</div>
                      <div className="text-[8px] text-white/40">{model.task}</div>
                    </div>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded ${
                      model.speed === 'Fast' ? 'bg-green-500/20 text-green-400' :
                      model.speed === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {model.speed}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-blue-500/10 border border-blue-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-blue-400 font-semibold mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Vision API Services
                </div>
                <div className="flex flex-wrap gap-1">
                  {['Google Vision', 'AWS Rekognition', 'Azure Vision', 'Clarifai'].map(api => (
                    <span key={api} className="text-[8px] px-1.5 py-0.5 rounded bg-white/10 text-white/50">
                      {api}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
