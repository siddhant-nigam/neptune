import { useState, useEffect } from "react";

export default function EditDocumentModal({ isOpen, document, onClose, onSave }) {
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState("pending");

  useEffect(() => {
    if (document) {
      setEditName(document.name);
      setEditStatus(document.status);
    }
  }, [document]);

  if (!isOpen || !document) return null;

  const handleSave = () => {
    if (editName.trim() === "") return;
    onSave({ ...document, name: editName.trim(), status: editStatus });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6">
        <h2 className="text-lg font-semibold mb-4">Edit Document</h2>

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Document Name
        </label>
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-4"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <select
          value={editStatus}
          onChange={(e) => setEditStatus(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-6"
        >
          <option value="needs_signing">Needs Signing</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-500 transition cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
