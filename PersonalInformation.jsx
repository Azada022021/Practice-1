function PersonalInformation({ firstName, lastName, middleName, address, birthdate }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-6">
      <h2 className="text-lg font-bold mb-2">Personal Information</h2>

      <p><span className="font-semibold">First Name: Jerry May </span> {firstName}</p>
      <p><span className="font-semibold">Last Name: Azada </span> {lastName}</p>
      <p><span className="font-semibold">Middle Name: Macayan </span> {middleName}</p>
      <p><span className="font-semibold">Address: Brgy. San Luis Mamb. Occidental Mindoro</span> {address}</p>
      <p><span className="font-semibold">Birthdate: August 20, 2005 </span> {birthdate}</p>
    </div>
  );
}

export default PersonalInformation;
