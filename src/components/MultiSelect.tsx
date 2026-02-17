"use client";

import { Listbox } from "@headlessui/react";
import { useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export interface SelectOption {
  label: string;
  value: string;
}

interface MultiSelectProps {
  options: SelectOption[];
  placeholder?: string;
  onChange?: (values: string[]) => void;
}

export default function MultiSelect({
  options,
  placeholder = "Select options",
  onChange,
}: MultiSelectProps) {
  const [selected, setSelected] = useState<SelectOption[]>([]);
  const [search, setSearch] = useState("");

  const parentRef = useRef<HTMLDivElement>(null);

  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [options, search]);

  const rowVirtualizer = useVirtualizer({
    count: filteredOptions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 35,
  });

  const handleChange = (items: SelectOption[]) => {
    setSelected(items);
    onChange?.(items.map((i) => i.value));
  };

  const toggleSelectAll = () => {
    if (selected.length === options.length) {
      handleChange([]);
    } else {
      handleChange(options);
    }
  };

  return (
    <div className="w-72">
      <Listbox value={selected} onChange={handleChange} multiple>
        <div className="relative">
          <Listbox.Button className="w-full border rounded p-2 text-left bg-white">
            {selected.length > 0
              ? `${selected.length} selected`
              : placeholder}
          </Listbox.Button>

          <Listbox.Options className="absolute mt-2 w-full bg-white border rounded shadow z-10">
            <div className="p-2 border-b">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded p-1"
              />
            </div>

            <div className="p-2 border-b">
              <button
                type="button"
                onClick={toggleSelectAll}
                className="text-blue-600 text-sm"
              >
                {selected.length === options.length
                  ? "Clear All"
                  : "Select All"}
              </button>
            </div>

            <div
              ref={parentRef}
              className="max-h-52 overflow-auto"
              style={{ position: "relative" }}
            >
              <div
                style={{
                  height: rowVirtualizer.getTotalSize(),
                  width: "100%",
                  position: "relative",
                }}
              >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const option = filteredOptions[virtualRow.index];

                  return (
                    <div
                      key={option.value}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                    >
                      <Listbox.Option
                        value={option}
                        className="cursor-pointer p-2 hover:bg-gray-100"
                      >
                        {option.label}
                      </Listbox.Option>
                    </div>
                  );
                })}
              </div>
            </div>
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}
