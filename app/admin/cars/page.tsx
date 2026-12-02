"use client";

import AdminPageHeader from "@/components/admin/pageheader";
import { Plus } from "lucide-react";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import Modal from "@/components/modal";
import { getAllCarMake, getAllCarModels, getAllCategory } from "@/api/carService";

export default function AdminCarsPage() {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false)

  type OptionItem = { id: string | number; name?: string };

  const [make, setMake] = useState<OptionItem[]>([])
  const [model, setModel] = useState<OptionItem[]>([])
  const [category, setCategory] = useState<OptionItem[]>([])

  const [form, setForm] = useState({
    make_id: "",
    model_id: "",
    category_id: "",
    stock_number: "",
    ownership_type: "",
    condition: "",
    operational_status: "",
    year: "",
    vin: "",
    registration_number: "",
    transmission: "",
    fuel_type: "",
    milage_km: "",
    color: "",
    seats: "",
    description: "",
    is_active: "",
  });

  useEffect(()=>{
    const getCarCat = async ()=>{
      const res = await getAllCategory()
      setCategory(res.data)
    }

    getCarCat()
  },[])

   useEffect(() => {
     const getCarMake = async () => {
       const res = await getAllCarMake();
       setMake(res.data);
     };

     getCarMake();
   }, []);

    useEffect(() => {
      const getCarModel = async () => {
        const res = await getAllCarModels();
        setModel(res.data);
      };

      getCarModel();
    }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Handle submission API call here using `form`
    console.log("Submitting Car Data:", form);

    // Close modal on success
    setModalOpen(false);
  };

  return (
    <div>
      <AdminPageHeader
        title="Managers Cars"
        subtitle="Add, remove, edit or update car details"
        action={() => setModalOpen(true)}
        actionText="Add Car"
      />

      <Modal
        title="Create Car"
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        size="w-3xl"
      >
        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-h-[75vh] overflow-y-auto px-1"
        >
          {/* Categorization & IDs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Car Make
              </label>
              <select
                name=""
                id=""
                value={form.make_id}
                onChange={handleChange}
                className="form-control"
              >
                {make.map((item) => (
                  <option key={item.id} value={item.id} className="text-black">
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Car Model
              </label>
              <select
                name=""
                id=""
                value={form.model_id}
                onChange={handleChange}
                className="form-control"
              >
                {model.map((item) => (
                  <option key={item.id} value={item.id} className="text-black">
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Car Category
              </label>
              <select
                name=""
                id=""
                value={form.category_id}
                onChange={handleChange}
                className="form-control"
              >
                {category.map((item) => (
                  <option key={item.id} value={item.id} className="text-black">
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Registration & Identification */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock Number
              </label>
              <input
                type="text"
                name="stock_number"
                value={form.stock_number}
                onChange={handleChange}
                placeholder="STK-001"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                VIN
              </label>
              <input
                type="text"
                name="vin"
                value={form.vin}
                onChange={handleChange}
                placeholder="17-character VIN"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Registration Number
              </label>
              <input
                type="text"
                name="registration_number"
                value={form.registration_number}
                onChange={handleChange}
                placeholder="ABC-1234"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Status & Ownership */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ownership Type
              </label>
              <select
                name="ownership_type"
                value={form.ownership_type}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select Ownership</option>
                <option value="owned">Owned</option>
                <option value="leased">Leased</option>
                <option value="consignment">Consignment</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Condition
              </label>
              <select
                name="condition"
                value={form.condition}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select Condition</option>
                <option value="new">New</option>
                <option value="used">Used</option>
                <option value="certified_pre_owned">Certified Pre-Owned</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Operational Status
              </label>
              <select
                name="operational_status"
                value={form.operational_status}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select Status</option>
                <option value="available">Available</option>
                <option value="maintenance">In Maintenance</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
                <option value="reserved">Reserved</option>
                <option value="inactive">In-Active</option>
              </select>
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year
              </label>
              <input
                type="number"
                name="year"
                value={form.year}
                onChange={handleChange}
                placeholder="2024"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Transmission
              </label>
              <select
                name="transmission"
                value={form.transmission}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select</option>
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
                <option value="cvt">CVT</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fuel Type
              </label>
              <select
                name="fuel_type"
                value={form.fuel_type}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select</option>
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="hybrid">Hybrid</option>
                <option value="electric">Electric</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mileage (km)
              </label>
              <input
                type="number"
                name="milage_km"
                value={form.milage_km}
                onChange={handleChange}
                placeholder="50000"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Color, Seats, Active */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color
              </label>
              <input
                type="text"
                name="color"
                value={form.color}
                onChange={handleChange}
                placeholder="Black"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Seats
              </label>
              <input
                type="number"
                name="seats"
                value={form.seats}
                onChange={handleChange}
                placeholder="5"
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Visibility Status
              </label>
              <select
                name="is_active"
                value={form.is_active}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="">Select Visibility</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Enter additional details about the car..."
              className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="">Upload Vehicle Images</label>
            <input type="file" className="form-control" />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none"
            >
              Create Car
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
