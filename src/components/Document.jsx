import React from "react";
import { useState, useEffect } from "react";
import searchIcon from "../assets/search.png";
import moreIcon from "../assets/dot.png";
import iconRight from "../assets/right-icon.svg";
import EditDocumentModal from "./EditDocumentModal";
const STORAGE_KEY = "my_documents";

function StatusBadge({ status }) {
  if (status === "needs_signing") {
    return (
      <span className="bg-[#2F5D62] text-white text-xs px-3 py-1 rounded-full">
        Needs Signing
      </span>
    );
  }

  if (status === "pending") {
    return (
      <div>
        <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
          Pending
        </span>
        <p className="text-xs text-gray-400 italic mt-1">
          Waiting for 1 person
        </p>
      </div>
    );
  }

  return (
    <span className="bg-green-200 text-green-800 text-xs px-3 py-1 rounded-full">
      Completed
    </span>
  );
}

function ActionButton({ status }) {
  const base =
    "border border-gray-300 text-xs px-4 py-1.5 rounded-md text-gray-600";

  if (status === "needs_signing")
    return <button className={base}>Sign now</button>;
  if (status.startsWith("pending"))
    return <button className={base}>Preview</button>;
  return <button className={base}>Download PDF</button>;
}

export default function Document() {
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("pending");
  const [documents, setDocuments] = useState(() => {
    const storedDocs = localStorage.getItem(STORAGE_KEY);
    return storedDocs
      ? JSON.parse(storedDocs)
      : [
          {
            id: 1,
            name: "Title of Document Goes Here",
            status: "needs_signing",
          },
          { id: 2, name: "ok okok ok", status: "pending" },
          { id: 3, name: "siddhant document", status: "pending" },
          { id: 4, name: "documentsss", status: "completed" },
          { id: 5, name: "cbsndaxjna", status: "completed" },
          { id: 6, name: "Purchase Order", status: "completed" },
        ];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  }, [documents]);

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  const addDocument = () => {
    if (name === "") {
      return;
    }
    setDocuments((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: name,
        status: status,
      },
    ]);

    setName("");
  };

  const deleteDocument = (id) => {
    if (!Number.isInteger(id)) return;

    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);

  const openEditModal = (doc) => {
    setEditingDoc({ ...doc });
    setIsEditOpen(true);
  };

  const handleEditSave = (updatedDoc) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === updatedDoc.id ? updatedDoc : doc))
    );
    setIsEditOpen(false);
    setEditingDoc(null);
  };

  return (
    <main className="flex-1 bg-[#f6f5f3] p-10">
      <div className="flex gap-2 text-sm text-gray-400 mb-4">
        <p className="text-teal-700">Home</p>
        <img src={iconRight} alt="" />
        <p className="text-gray-400">Documents</p>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-serif text-gray-900">My Documents</h1>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter document name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 rounded-md pl-4 pr-10 py-2 text-sm w-64"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="needs_signing">Needs Signing</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <button
            onClick={addDocument}
            className="bg-green-600 px-2 py-2 rounded-lg text-white cursor-pointer hover:bg-green-400 transition duration-300"
          >
            Add Document
          </button>
        </div>

        <div className="relative bg-white">
          <input
            type="text"
            placeholder="Search documents"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-md pl-4 pr-10 py-2 text-sm w-64"
          />
          <img
            src={searchIcon}
            alt="Search"
            className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 opacity-50"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-white">
            <tr>
              <th className="px-4 py-3 w-10">
                <input type="checkbox" />
              </th>
              <th className="px-4 py-3 text-left font-medium">Document Name</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Last Modified</th>
              <th className="px-4 py-3"></th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>

          <tbody>
            {filteredDocuments.length === 0 && (
              <tr>
                <td colSpan="6" className="px-4 py-6 text-center text-gray-400">
                  No documents found
                </td>
              </tr>
            )}

            {filteredDocuments.map((doc) => (
              <tr
                key={doc.id}
                className="border-b last:border-none hover:bg-gray-50"
              >
                <td className="px-4 py-4">
                  <input type="checkbox" />
                </td>

                <td className="px-4 py-4 text-teal-700 font-medium">
                  {doc.name}
                </td>

                <td className="px-4 py-4">
                  <StatusBadge status={doc.status} />
                </td>

                <td className="px-4 py-4 text-gray-500 text-xs">
                  10/22/2024
                  <br />
                  2:01 pm
                </td>

                <td className="px-4 py-4">
                  <ActionButton status={doc.status} />
                </td>

                <td className="flex gap-2 items-center py-4">
                  <button
                    onClick={() => openEditModal(doc)}
                    className="px-2 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-500 transition duration-300"
                  >
                    Update
                  </button>
                  <button
                    className="px-2 py-2 bg-red-600 text-amber-50 rounded-lg cursor-pointer hover:bg-red-500 transition duration-300"
                    onClick={() => {
                      deleteDocument(doc.id);
                    }}
                  >
                    Delete
                  </button>
                </td>

                <td className="px-4 py-4">
                  <img
                    src={moreIcon}
                    alt="More"
                    className="w-4 h-4 opacity-60 cursor-pointer"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EditDocumentModal
        isOpen={isEditOpen}
        document={editingDoc}
        onClose={() => {
          setIsEditOpen(false);
          setEditingDoc(null);
        }}
        onSave={handleEditSave}
      />
    </main>
  );
}
