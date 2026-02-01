import React, { useEffect, useState } from "react";
import {
  Checkbox,
  Combobox,
  Group,
  Pill,
  PillsInput,
  useCombobox,
} from "@mantine/core";
import { IconSelector } from "@tabler/icons-react";

type MultiInputProps = {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  options: string[];
  values?: string[];
  onChange?: (values: string[]) => void;
};

const MultiInput: React.FC<MultiInputProps> = ({
  title,
  icon: Icon,
  options,
  values: initialValues = [],
  onChange,
}) => {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
    onDropdownOpen: () => combobox.updateSelectedOptionIndex("active"),
  });

  const [search, setSearch] = useState("");
  const [data, setData] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (options) setData(options);
  }, [options]);

  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);

  const exactOptionMatch = data.some(
    (item) => item.toLowerCase() === search.toLowerCase()
  );

  const handleValueSelect = (val: string) => {
    setSearch("");

    if (val === "$create") {
      setData((current) => [...current, search]);
      setSelected((current) => [...current, search]);
      return;
    }

    setSelected((current) =>
      current.includes(val)
        ? current.filter((v) => v !== val)
        : [...current, val]
    );
  };

  const handleValueRemove = (val: string) =>
    setSelected((current) => current.filter((v) => v !== val));

  const pills = selected.slice(0, 1).map((item) => (
    <Pill key={item} withRemoveButton onRemove={() => handleValueRemove(item)}>
      {item}
    </Pill>
  ));

  const filtered = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const optionsElements = filtered.map((item) => (
    <Combobox.Option value={item} key={item} active={selected.includes(item)}>
      <Group gap="sm">
        <Checkbox
          size="xs"
          color="brightSun.4"
          checked={selected.includes(item)}
          onChange={() => {}}
          aria-hidden
          tabIndex={-1}
          style={{ pointerEvents: "none" }}
        />
        <span className="text-mine-shaft-300">{item}</span>
      </Group>
    </Combobox.Option>
  ));

  return (
    <Combobox store={combobox} onOptionSubmit={handleValueSelect}>
      <Combobox.DropdownTarget>
        <PillsInput
          variant="unstyled"
          rightSection={<IconSelector />}
          onClick={() => combobox.toggleDropdown()}
          leftSection={
            <div className="text-bright-sun-400 p-1 bg-mine-shaft-900 rounded-full mr-2">
              <Icon size={18} />
            </div>
          }
        >
          <Pill.Group>
            {selected.length > 0 ? (
              <>
                {pills}
                {selected.length > 1 && (
                  <Pill>+{selected.length - 1} more</Pill>
                )}
              </>
            ) : (
              <span className="text-mine-shaft-400">{title}</span>
            )}
          </Pill.Group>
        </PillsInput>
      </Combobox.DropdownTarget>

      <Combobox.Dropdown>
        <Combobox.Search
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          placeholder="Search"
        />

        <Combobox.Options>
          {optionsElements}

          {!exactOptionMatch && search.length > 0 && (
            <Combobox.Option value="$create">
              + Create "{search}"
            </Combobox.Option>
          )}

          {filtered.length === 0 && (
            <Combobox.Empty>Nothing found</Combobox.Empty>
          )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default MultiInput;
