"""Genere une phrase par wav. usage: voix.py <dossier_modeles> <dossier_sortie> <part> <nparts> [--tout]"""
import sys,os,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
from script import S
M,O,p,n=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); os.makedirs(O,exist_ok=True)
o=ort.SessionOptions(); o.intra_op_num_threads=2
k=Kokoro.from_session(ort.InferenceSession(M+'/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),M+'/voices-v1.0.bin')
L=[(f"{s}_{i}",t) for s,_,ls in S for i,t in enumerate(ls)]
for name,t in L[p::n]:
    if os.path.exists(f'{O}/{name}.wav') and '--tout' not in sys.argv: continue
    a,sr=k.create(t,voice='ff_siwis',speed=0.97,lang='fr-fr'); sf.write(f'{O}/{name}.wav',a,sr)
