"use client";

import {
  Box,
  Button,
  Checkbox,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
  Tooltip,
  useTheme,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useEffect, useMemo, useState } from "react";
import type { ThemeMode } from "@/theme/createTheme";
import { ThemeRegistry } from "@/theme/ThemeRegistry";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "mui-todo-items-v1";
const MODE_STORAGE_KEY = "mui-todo-mode-v1";

function TodoPageContent() {
  const theme = useTheme();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos],
  );

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: Date.now().toString(), text: trimmed, completed: false },
      ...prev,
    ]);
    setInput("");
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        color: "text.primary",
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          sx={{
            p: 3,
            bgcolor: "background.paper",
            boxShadow: theme.palette.elevation?.medium,
          }}
        >
          <Stack spacing={3}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                  Todo List
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Capture what matters, one task at a time.
                </Typography>
              </Box>
            </Box>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "center",
              }}
            >
              <TextField
                fullWidth
                size="small"
                label="Add a new task"
                placeholder="Type your next todo and press Enter"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                variant="contained"
                onClick={handleAdd}
                disabled={!input.trim()}
                sx={{ whiteSpace: "nowrap" }}
              >
                Add
              </Button>
            </Stack>

            {todos.length === 0 ? (
              <Box
                sx={{
                  borderRadius: 2,
                  border: "1px dashed",
                  borderColor: "divider",
                  py: 3,
                  px: 2,
                  textAlign: "center",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  You have no tasks yet. Start by adding your first todo above.
                </Typography>
              </Box>
            ) : (
              <List dense disablePadding>
                {todos.map((todo) => (
                  <ListItem
                    key={todo.id}
                    disableGutters
                    secondaryAction={
                      <Tooltip title="Delete">
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={() => handleDelete(todo.id)}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    }
                    sx={{
                      borderRadius: 2,
                      px: 1,
                      "&:hover": {
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Checkbox
                        edge="start"
                        checked={todo.completed}
                        onChange={() => handleToggle(todo.id)}
                        tabIndex={-1}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={todo.text}
                      primaryTypographyProps={{
                        sx: todo.completed
                          ? {
                              textDecoration: "line-through",
                              color: "text.secondary",
                            }
                          : undefined,
                      }}
                    />
                    <ListItemSecondaryAction />
                  </ListItem>
                ))}
              </List>
            )}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pt: 1,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {remainingCount === 0
                  ? "All caught up. Nice work!"
                  : `${remainingCount} task${
                      remainingCount > 1 ? "s" : ""
                    } remaining`}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

export default function Home() {
  const [mode, setMode] = useState<ThemeMode>("dark");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(MODE_STORAGE_KEY) as
      | ThemeMode
      | null;
    if (stored === "light" || stored === "dark") {
      setMode(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(MODE_STORAGE_KEY, mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const ModeIcon = mode === "dark" ? LightModeOutlinedIcon : DarkModeOutlinedIcon;

  return (
    <ThemeRegistry mode={mode}>
      <Box
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: (theme) => theme.zIndex.appBar + 1,
        }}
      >
        <Tooltip title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
          <IconButton
            size="small"
            onClick={toggleMode}
            sx={{
              bgcolor: "background.paper",
              boxShadow: (theme) => theme.palette.elevation?.low,
              "&:hover": {
                bgcolor: "background.paper",
              },
            }}
          >
            <ModeIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
      <TodoPageContent />
    </ThemeRegistry>
  );
}

