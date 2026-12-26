import type { LocalizedText } from "./projects";
// File này do "python build.py --portfolio" trong thư mục TNH Website ghi ra, không sửa tay.
import tnhTool from "./tnh-tool.json";

export const toolCount = tnhTool.all;

export const toolLinks: Record<"home" | "start", LocalizedText> = {
  home: { ENG: `${tnhTool.url}/en/`, VIE: `${tnhTool.url}/` },
  start: {
    ENG: `${tnhTool.url}/en/get-started/`,
    VIE: `${tnhTool.url}/huong-dan/bat-dau/`,
  },
};

export type ToolHighlight = {
  title: LocalizedText;
  description: LocalizedText;
  href: LocalizedText;
};

const commandsENG = `${tnhTool.url}/en/#commands`;

export const toolHighlights: ToolHighlight[] = [
  {
    title: { ENG: "Model from CAD", VIE: "Dựng hình từ CAD" },
    description: {
      ENG: "Piles, columns, walls and floor openings, placed from a linked drawing.",
      VIE: "Cọc, cột, vách và lỗ mở sàn, đặt theo bản CAD đã link.",
    },
    href: { ENG: commandsENG, VIE: `${tnhTool.url}/huong-dan/tao-cot-vach-tu-cad/` },
  },
  {
    title: { ENG: "Dimension and name", VIE: "Dim và đặt tên" },
    description: {
      ENG: "Grid, column and foundation dimensions, and names that follow the grid order.",
      VIE: "Dim lưới trục, cột, móng và đặt tên cấu kiện theo thứ tự trục.",
    },
    href: { ENG: commandsENG, VIE: `${tnhTool.url}/huong-dan/dim-luoi-truc/` },
  },
  {
    title: { ENG: "Issue documents", VIE: "Ra hồ sơ" },
    description: {
      ENG: "Create and number sheets, build print sets, and exchange schedules with Excel.",
      VIE: "Tạo và đánh số sheet, lập bộ in, trao đổi bảng thống kê với Excel.",
    },
    href: { ENG: commandsENG, VIE: `${tnhTool.url}/huong-dan/tao-sheet/` },
  },
  {
    title: { ENG: "Check and connect", VIE: "Kiểm tra và kết nối" },
    description: {
      ENG: "Compare the model with grids, CAD and ETABS, or work with it through an AI assistant.",
      VIE: "So mô hình với lưới trục, CAD, ETABS, hoặc giao việc qua trợ lý AI.",
    },
    href: { ENG: `${tnhTool.url}/en/#ai`, VIE: `${tnhTool.url}/huong-dan/kiem-tra-mo-hinh/` },
  },
];
