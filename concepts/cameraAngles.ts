import type { CameraAngle } from '../types';

export const CAMERA_ANGLES: CameraAngle[] = [
  {
    name: "1. Góc lưng 3/4 nhìn qua vai",
    prompt: "Giữ nguyên nhân vật, ánh sáng, outfit và nền gốc. Xoay camera 3/4 từ phía sau, vai trái gần ống kính, nhân vật nhìn nhẹ qua vai về lens. Không đổi pose, không sinh nội dung mới, chỉ thay đổi hướng máy và crop. Camera height = ngang vai, Camera rotation = 45° (trái hoặc phải), Focal length = 70–105mm, Framing = từ giữa lưng/ngực đến đỉnh đầu, Perspective = trung tính, 3/4 view."
  },
  {
    name: "2. Góc chính diện trung cảnh",
    prompt: "Giữ nguyên pose và biểu cảm gốc. Chụp chính diện nhân vật, vai thả lỏng, ánh sáng trung tính. Không đổi ánh sáng hoặc phông nền. Camera height = ngang tầm mắt, Focal length = 50–85mm, Framing = từ giữa đùi đến đầu, Perspective = cân đối, trung tâm."
  },
  {
    name: "3. Góc nghiêng ngang 90°",
    prompt: "Giữ nguyên nhân vật, ánh sáng và outfit. Xoay góc profile 90°, chụp ngang cổ và vai. Không thay đổi ánh sáng hoặc biểu cảm. Camera rotation = 90° sang phải, Camera height = ngang cổ, Focal length = 85–105mm, Framing = từ giữa ngực đến đầu, Gaze = hướng ra xa, không nhìn lens."
  },
  {
    name: "4. Góc trung cảnh vuốt tóc",
    prompt: "Giữ nguyên pose, ánh sáng và nền. Một tay vuốt tóc, ánh nhìn lệch trái nhẹ, không đổi tông ảnh. Không thêm chi tiết hoặc thay đổi nền. Camera height = ngang vai, Framing = từ eo lên đầu, Focal length = 50–70mm, Angle = eye-level slight left."
  },
  {
    name: "5. Góc cận nghiêng bên",
    prompt: "Giữ nguyên ánh sáng và bối cảnh. Chụp cận ngang tầm mắt, vai trái gần máy, hướng nhìn xa lens. Không thay đổi nền hoặc độ mờ gốc. Camera height = ngang mắt, Rotation = 90° phải, Focal length = 85–105mm, Crop = giữa ngực → đầu, Depth of field = f/2.0–f/2.8, Framing = 2/3 khuôn mặt."
  },
  {
    name: "6. Góc 3/4 lạnh",
    prompt: "Giữ nguyên dáng và ánh sáng gốc. Đầu hơi cúi, mắt nhìn thẳng lens. Không đổi ánh sáng hoặc tông màu. Camera rotation = 3/4 từ sau bên phải, Camera height = ngang mắt, Focal length = 50–85mm, Framing = từ ngực đến đầu."
  },
  {
    name: "7. Góc toàn thân low-angle",
    prompt: "Giữ nguyên pose (1 gối chạm đất, 1 chân dựng lên). Camera đặt thấp, chụp hướng lên tạo cảm giác mạnh mẽ. Không đổi ánh sáng hoặc nền. Camera height = ngang hông, Rotation = 30° phải, Tilt = +10° hướng lên, Focal length = 35–50mm, Framing = toàn thân."
  },
  {
    name: "8. Góc cận 3/4 Eye-Level",
    prompt: "Giữ nguyên nhân vật, ánh sáng, background. Zoom nhẹ vào đầu – vai, chụp 3/4 nghiêng. Không sinh ánh sáng hoặc chi tiết mới. Camera height = ngang mắt, Rotation = 3/4 về lens, Focal length = 85–105mm, Framing = đầu và vai, Lighting = natural neutral tone."
  },
  {
    name: "9. Góc cận 3/4 Close-Up (Alternate)",
    prompt: "Giữ nguyên ánh sáng và outfit. Căn khung cận sâu, tập trung vùng mặt và cổ. Không thay đổi nền hoặc độ tương phản. Lens = 85mm, Framing = close-up đầu, cổ, vai, Perspective = nhấn mạnh đối xứng khuôn mặt."
  },
  {
    name: "10. Góc qua vai - Over-Shoulder",
    prompt: "Giữ nguyên nhân vật và ánh sáng. Chụp qua vai, tạo bố cục chéo với khoảng trống lớn. Không thêm vật thể mới. Camera height = ngang vai, Rotation = 30°, Framing = 30% vai – 70% không gian âm, Focal length = 70–85mm."
  },
  {
    name: "11. Góc ngửa nhẹ",
    prompt: "Giữ nguyên pose, ánh sáng và nền. Nâng khung để tôn đường jawline, biểu cảm trung tính. Không thay đổi môi trường. Camera height = thấp hơn mắt ~10cm, Tilt angle = +10°, Focal length = 85mm, Lighting = soft contrast sculptural."
  },
  {
    name: "12. Góc bán thân editorial",
    prompt: "Giữ nguyên dáng, ánh sáng và outfit. Tạo cảm giác khối điêu khắc bằng bố cục, không thay đổi hậu cảnh. Camera height = eye-level, Framing = từ ngực lên đầu, Focal length = 50–70mm, Rotation = nhẹ ±10°."
  },
  {
    name: "13. Góc chéo nhìn lên",
    prompt: "Giữ nguyên nhân vật, pose và ánh sáng. Đặt camera thấp, chụp chéo hướng lên, không đổi background hoặc tone màu. Camera height = thấp hơn mắt, Tilt = +15° hướng lên, Focal length = 50mm, Framing = từ ngực hoặc nửa thân."
  }
];
