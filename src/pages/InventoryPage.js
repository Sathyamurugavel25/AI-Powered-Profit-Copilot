import React, { useState } from "react";
import {
  Package,
  AlertTriangle,
  Upload,
  DollarSign,
  Trash2,
  CheckCircle
} from "lucide-react";

export default function InventoryPage() {

  const defaultItems = [
    {
      name: "Wireless Earbuds",
      stock: 120,
      cost: 650
    },
    {
      name: "Coffee Maker",
      stock: 45,
      cost: 1400
    },
    {
      name: "Yoga Mat",
      stock: 12,
      cost: 320
    },
    {
      name: "Laptop Stand",
      stock: 4,
      cost: 680
    }
  ];

  const [items, setItems] =
    useState(defaultItems);

  const [uploaded, setUploaded] =
    useState(false);

  const [fileName, setFileName] =
    useState("");

  const handleUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const reader =
      new FileReader();

    reader.onload = (event) => {

      const text =
        event.target.result;

      const rows =
        text.trim().split("\n");

      const parsed =
        rows
          .slice(1)
          .map((row) => {

            const cols =
              row.split(",");

            return {
              name:
                cols[0] || "",
              stock:
                Number(cols[1]) || 0,
              cost:
                Number(cols[2]) || 0
            };
          });

      if (parsed.length > 0) {

        setItems(parsed);

        localStorage.setItem(
          "inventoryData",
          JSON.stringify(parsed)
        );

        setUploaded(true);
      }
    };

    reader.readAsText(file);
  };

  const removeDataset = () => {

    localStorage.removeItem(
      "inventoryData"
    );

    setItems(defaultItems);

    setUploaded(false);

    setFileName("");
  };

  const totalValue = items.reduce(
    (sum, item) =>
      sum + item.stock * item.cost,
    0
  );

  const lowStock = items.filter(
    (item) => item.stock <= 20
  ).length;

  const criticalStock =
    items.filter(
      (item) => item.stock <= 5
    ).length;

  const getStatus = (stock) => {

    if (stock <= 5)
      return {
        text: "Critical",
        color: "#ef4444"
      };

    if (stock <= 20)
      return {
        text: "Low Stock",
        color: "#f59e0b"
      };

    return {
      text: "Healthy",
      color: "#22c55e"
    };
  };

  return (
    <div>

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "flex-start",
          gap: "20px",
          marginBottom: "25px"
        }}
      >

        <div>
          <h1>
            Inventory & Cost
          </h1>

          <p
            style={{
              color: "#94a3b8"
            }}
          >
            Stock Monitoring &
            Cost Intelligence
          </p>
        </div>

        {/* SINGLE DATASET UPLOAD */}

        <div
          style={{
            width: "280px",
            background:
              "#111827",
            border:
              "1px solid #2979ff",
            borderRadius: "18px",
            padding: "18px"
          }}
        >

          <h4
            style={{
              marginTop: 0
            }}
          >
            <Upload size={16} />
            {" "}
            Dataset Upload
          </h4>

          <input
            type="file"
            accept=".csv"
            onChange={
              handleUpload
            }
            style={{
              width: "100%",
              marginTop: "10px"
            }}
          />

          {uploaded && (
            <div
              style={{
                color:
                  "#22c55e",
                marginTop:
                  "10px",
                fontWeight:
                  "bold"
              }}
            >
              <CheckCircle
                size={16}
              />
              {" "}
              Uploaded
            </div>
          )}

          {fileName && (
            <p
              style={{
                color:
                  "#94a3b8",
                fontSize:
                  "12px"
              }}
            >
              {fileName}
            </p>
          )}

          <button
            className="btn"
            onClick={
              removeDataset
            }
            style={{
              width: "100%",
              marginTop:
                "10px",
              background:
                "#ef4444"
            }}
          >
            <Trash2
              size={16}
            />
            {" "}
            Remove Dataset
          </button>

        </div>

      </div>

      {/* CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "16px",
          marginBottom: "24px"
        }}
      >

        <Card
          title="Inventory Value"
          value={`₹${totalValue.toLocaleString(
            "en-IN"
          )}`}
          icon={<DollarSign />}
          color="#2979ff"
        />

        <Card
          title="Products"
          value={items.length}
          icon={<Package />}
          color="#00e5c3"
        />

        <Card
          title="Low Stock"
          value={lowStock}
          icon={
            <AlertTriangle />
          }
          color="#f59e0b"
        />

        <Card
          title="Critical"
          value={
            criticalStock
          }
          icon={
            <AlertTriangle />
          }
          color="#ef4444"
        />

      </div>

      {/* TABLE */}

      <div
        style={{
          background:
            "#111827",
          borderRadius:
            "18px",
          overflow: "auto"
        }}
      >

        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse"
          }}
        >
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
              <th>Unit Cost</th>
              <th>Total Value</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {items.map(
              (
                item,
                index
              ) => {

                const status =
                  getStatus(
                    item.stock
                  );

                return (
                  <tr
                    key={
                      index
                    }
                  >
                    <td>
                      {
                        item.name
                      }
                    </td>

                    <td>
                      {
                        item.stock
                      }
                    </td>

                    <td>
                      ₹
                      {item.cost.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {(
                        item.stock *
                        item.cost
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>

                      <span
                        style={{
                          background:
                            status.color +
                            "22",
                          color:
                            status.color,
                          padding:
                            "6px 12px",
                          borderRadius:
                            "999px",
                          fontWeight:
                            600
                        }}
                      >
                        {
                          status.text
                        }
                      </span>

                    </td>
                  </tr>
                );
              }
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

function Card({
  title,
  value,
  icon,
  color
}) {

  return (
    <div
      style={{
        background:
          "#111827",
        padding: "20px",
        borderRadius:
          "18px"
      }}
    >

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems:
            "center"
        }}
      >
        <span
          style={{
            color:
              "#94a3b8"
          }}
        >
          {title}
        </span>

        <div
          style={{
            color
          }}
        >
          {icon}
        </div>
      </div>

      <h2
        style={{
          marginTop:
            "12px"
        }}
      >
        {value}
      </h2>

    </div>
  );
}