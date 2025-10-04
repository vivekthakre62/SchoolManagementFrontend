import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Navbar from "../Component/Navbar";
import BackgroundImage from "../images/Gemini_Generated_Image_g3sdeyg3sdeyg3sd.png"; // ✅ background image

function Profile() {
  const [student, setStudent] = useState(null);
  const [event, setEvent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);
  const token = JSON.parse(localStorage.getItem("token"));
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/user/getUser/${user.email}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setStudent(res.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchEventCount = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/eventRegiter/regsize/${user.email}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEvent(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
    fetchEventCount();
  }, [token, user.email]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB!");
      return;
    }
    setPreview(URL.createObjectURL(file));
    handleUpload(file);
  };

  const handleUpload = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post(
        `http://localhost:8080/api/user/uploadProfilePic/${user.email}`,
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );

      const updatedUser = await axios.get(
        `http://localhost:8080/api/user/getUser/${user.email}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStudent(updatedUser.data);
      alert("Profile picture uploaded successfully!");
      setPreview(null);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed!");
    }
  };

  if (loading) return <p className="text-center mt-10 text-white">Loading...</p>;

  return (
    <div className="relative min-h-screen bg-gray-900 flex justify-center items-center">
      {/* Background Image */}
      <img
        src={BackgroundImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 w-full max-w-md">
        <Navbar />
        <div className="bg-gray-800/70 backdrop-blur-md shadow-lg rounded-2xl p-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center mb-6">
            <img
              src={
                preview ||
                (student?.fileName
                  ? `http://localhost:8080/api/user/image/${user.email}`
                  : "https://via.placeholder.com/150?text=No+Image")
              }
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-600 shadow"
            />
            <button
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={() => fileInputRef.current.click()}
            >
              {student?.fileName ? "Change Picture" : "Upload Picture"}
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          {/* Profile Info */}
          <h2 className="text-2xl font-bold text-center mb-6 text-blue-400">
            Student Profile
          </h2>

          {student ? (
            <div className="space-y-4 text-gray-50">
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Name:</span>
                <span>{student.fullName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Email:</span>
                <span>{student.email}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Registered Events:</span>
                <span>{event || 0}</span>
              </div>
              <div className="text-center mt-6">
                <button className="w-full bg-yellow-500 text-white py-2 px-4 rounded-lg hover:bg-yellow-600 transition">
                  Update Profile
                </button>
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-500">No profile data available</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
