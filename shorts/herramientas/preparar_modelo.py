"""Agrega al modelo Kokoro la salida de duraciones (una vez por instalación)."""
import onnx
from onnx import helper, TensorProto
m = onnx.load('modelos/kokoro-v1.0.onnx')
m.graph.node.append(helper.make_node('Identity', ['/encoder/Cast_output_0'], ['duration'], name='salida_duracion'))
m.graph.output.append(helper.make_tensor_value_info('duration', TensorProto.INT64, [1, None]))
onnx.save(m, 'modelos/kokoro-tiempos.onnx')
