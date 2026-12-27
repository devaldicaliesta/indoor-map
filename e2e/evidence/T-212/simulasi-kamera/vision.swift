import Foundation
import Vision

let folder = URL(fileURLWithPath: CommandLine.arguments[1])
var found: [String: [String]] = [:]
let files = try FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)
for file in files where file.pathExtension == "png" {
  let request = VNDetectBarcodesRequest()
  request.symbologies = [.qr]
  try VNImageRequestHandler(url: file).perform([request])
  found[file.deletingPathExtension().lastPathComponent] = (request.results ?? []).compactMap { $0.payloadStringValue }
}
let data = try JSONSerialization.data(withJSONObject: found, options: [.sortedKeys, .prettyPrinted])
FileHandle.standardOutput.write(data)
