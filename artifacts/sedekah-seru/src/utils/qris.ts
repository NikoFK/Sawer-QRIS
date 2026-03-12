
export const STATIC_QRIS_STRING =
  "00020101021126610014COM.GO-JEK.WWW01189360091434489788180210G4489788180303UMI51440014ID.CO.QRIS.WWW0215ID10253724262920303UMI5204733353033605802ID5921FKS Projects, RUNGKUT6008SURABAYA61056029562070703A0163040A1B";

function crc16(str: string): string {
  let crc = 0xffff;
  for (let c = 0; c < str.length; c++) {
    crc ^= str.charCodeAt(c) << 8;
    for (let i = 0; i < 8; i++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc = crc << 1;
      }
    }
  }
  const hex = (crc & 0xffff).toString(16).toUpperCase();
  return hex.padStart(4, "0");
}

export function generateDynamicQRIS(staticQris: string, amount: number): string {
  const amountStr = amount.toString();

  const stripped = staticQris.slice(0, -4);

  const withDynamic = stripped.replace("010211", "010212");

  const parts = withDynamic.split("5802ID");

  const amountField = "54" + String(amountStr.length).padStart(2, "0") + amountStr;

  const assembled = parts[0] + amountField + "5802ID" + parts[1];

  const checksum = crc16(assembled);

  return assembled + checksum;
}
