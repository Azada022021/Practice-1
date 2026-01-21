function EducationalBackground({
  elementary,
  elementaryYear,
  juniorHigh,
  juniorHighYear,
  seniorHigh,
  seniorHighYear,
  college,
  collegeYear
}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-bold mb-2">Educational Background</h2>

      <p><span className="font-semibold">Elementary: San Luis Elementary School</span> {elementary}</p>
      <p className="mb-2 text-sm text-gray-600">{elementaryYear}</p>

      <p><span className="font-semibold">Junior High: Occidental Mindoro National High School</span> {juniorHigh}</p>
      <p className="mb-2 text-sm text-gray-600">{juniorHighYear}</p>

      <p><span className="font-semibold">Senior High: Occidental Mindoro National High School</span> {seniorHigh}</p>
      <p className="mb-2 text-sm text-gray-600">{seniorHighYear}</p>

      <p><span className="font-semibold">College: Occidental Mindoro State College Mamburao Campus</span> {college}</p>
      <p className="text-sm text-gray-600">{collegeYear}</p>
    </div>
  );
}

export default EducationalBackground;