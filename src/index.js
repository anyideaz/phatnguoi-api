import { callAPI } from "./apiCaller.js";

// Regular expression to validate license plate format
const licensePlateRegex = /^[0-9]{2}[A-Z][0-9]{5}$/;

/**
 * Handle license plate lookup
 * @param {string} licensePlate - License plate number
 * @returns {Promise<string>} - Message with the lookup result
 */
export const handleLicensePlateLookup = async (licensePlate) => {
  if (!licensePlateRegex.test(licensePlate)) {
    return "Bạn hãy nhập biển số theo format 30H47465";
  }

  try {
    const violations = await callAPI(licensePlate);
    if (violations && violations.length > 0) {
      let message = `Tìm thấy ${violations.length} lỗi vi phạm cho biển số ${licensePlate}\n`;
      violations.forEach((violation) => {
        const statusIcon = violation.status === "Đã xử phạt" ? "✅" : "❌";
        const resolutionPlaces = violation.resolutionPlaces
          .map(
            (place) =>
              `🏢 ${place.name}${place.address ? `, ${place.address}` : ""}`
          )
          .join("\n");

        message += `
🚗 Biển số: ${violation.licensePlate}
🔹 Loại xe: ${violation.vehicleType}
⏰ Thời gian vi phạm: ${violation.violationTime}
📍 Địa điểm: ${violation.violationLocation}
⚠️ Hành vi vi phạm: ${violation.violationBehavior}
${statusIcon} Trạng thái: ${violation.status}
🏢 Nơi giải quyết:\n${resolutionPlaces}
        `;
      });
      return message;
    } else {
      return `🎉 Không tìm thấy vi phạm cho biển số ${licensePlate}`;
    }
  } catch (error) {
    return `Đã xảy ra lỗi trong quá trính kiểm tra`;
  }
};
