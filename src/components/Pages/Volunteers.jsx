import { db, storage } from '../../firebaseConfig';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
// import { v4 as uuidv4 } from 'uuid';

const Volunteers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    social: '',
    work: '',
    photo: null,
    isNGO: false,
    ngoName: '',
    ngoRegistration: '',
    ngoLocation: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'file') {
      if (files[0] && files[0].size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, photo: 'File size should be less than 5MB' }));
      } else {
        setErrors(prev => ({ ...prev, photo: '' }));
        setFormData(prev => ({ ...prev, photo: files[0] }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (formData.phone && !/^[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    if (!formData.work.trim()) newErrors.work = 'Work description is required';
    if (formData.photo && formData.photo.size > 5 * 1024 * 1024) {
      newErrors.photo = 'File size should be less than 5MB';
    }
    if (formData.isNGO) {
      if (!formData.ngoName.trim()) newErrors.ngoName = 'NGO name is required';
      if (!formData.ngoRegistration.trim()) newErrors.ngoRegistration = 'Registration number is required';
      if (!formData.ngoLocation.trim()) newErrors.ngoLocation = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      let photoURL = '';
      if (formData.photo) {
        const photoRef = ref(storage, `volunteers/${uuidv4()}_${formData.photo.name}`);
        await uploadBytes(photoRef, formData.photo);
        photoURL = await getDownloadURL(photoRef);
      }

      const collectionName = formData.isNGO ? 'ngos' : 'volunteers';
      const docData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        social: formData.social,
        work: formData.work,
        photoURL,
        status: 'pending',
        createdAt: serverTimestamp(),
        isNGO: formData.isNGO
      };

      if (formData.isNGO) {
        docData.ngoName = formData.ngoName;
        docData.ngoRegistration = formData.ngoRegistration;
        docData.ngoLocation = formData.ngoLocation;
      }

      await addDoc(collection(db, collectionName), docData);

      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        social: '',
        work: '',
        photo: null,
        isNGO: false,
        ngoName: '',
        ngoRegistration: '',
        ngoLocation: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay with low opacity */}
      <div className="absolute inset-0 bg-black bg-opacity-25"></div>
      
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-lg border border-gray-200 relative z-10 bg-opacity-95">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 tracking-tight mb-2">
            {formData.isNGO ? 'NGO Registration' : 'Volunteer Application'}
          </h2>
          <p className="text-gray-600 text-lg">
            {formData.isNGO
              ? 'Join our network of impactful organizations'
              : 'Your skills and passion can make a difference'}
          </p>
        </div>

        {submitSuccess && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-md border border-green-200">
            <strong className="font-semibold">Success!</strong> Your application has been submitted.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="isNGO"
              name="isNGO"
              checked={formData.isNGO}
              onChange={handleChange}
              className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label htmlFor="isNGO" className="ml-2 text-gray-700">
              Registering as an NGO
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="mt-1 text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="1234567890"
            />
            {errors.phone && <p className="mt-1 text-red-500 text-sm">{errors.phone}</p>}
          </div>

          {formData.isNGO && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  NGO Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ngoName"
                  value={formData.ngoName}
                  onChange={handleChange}
                  className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                    errors.ngoName ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.ngoName && <p className="mt-1 text-red-500 text-sm">{errors.ngoName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  NGO Registration Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ngoRegistration"
                  value={formData.ngoRegistration}
                  onChange={handleChange}
                  className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                    errors.ngoRegistration ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.ngoRegistration && <p className="mt-1 text-red-500 text-sm">{errors.ngoRegistration}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  NGO Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ngoLocation"
                  value={formData.ngoLocation}
                  onChange={handleChange}
                  className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                    errors.ngoLocation ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.ngoLocation && <p className="mt-1 text-red-500 text-sm">{errors.ngoLocation}</p>}
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Social Media
            </label>
            <input
              type="text"
              name="social"
              value={formData.social}
              onChange={handleChange}
              className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="@username or profile link"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              {formData.isNGO ? 'Organization Mission' : 'Skills/Interests'} <span className="text-red-500">*</span>
            </label>
            <textarea
              name="work"
              value={formData.work}
              onChange={handleChange}
              rows={4}
              className={`mt-1 block w-full py-2 px-3 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${
                errors.work ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={
                formData.isNGO
                  ? "Describe your organization's mission and activities"
                  : "Tell us about your skills and how you'd like to contribute"
              }
            />
            {errors.work && <p className="mt-1 text-red-500 text-sm">{errors.work}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Photo {!errors.photo && <span className="text-gray-500">(optional)</span>}
            </label>
            <div className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${
              errors.photo ? 'border-red-500' : 'border-gray-300'
            }`}>
              <div className="space-y-1 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-gray-600">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                    <span>Upload a file</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleChange}
                      className="sr-only"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
              </div>
            </div>
            {errors.photo && <p className="mt-1 text-red-500 text-sm">{errors.photo}</p>}
            {formData.photo && (
              <p className="mt-2 text-sm text-gray-600">
                Selected: {formData.photo.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-4 rounded-md text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isSubmitting
                ? 'bg-indigo-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Volunteers;