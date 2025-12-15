import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  Container,
} from "@mui/material";
import { useForm } from "@tanstack/react-form";
import { useTranslation } from "react-i18next";
import { useLogin } from "../hooks";
import { getLoginSchema } from "../schemas/auth.schema";
import type { LoginFormData } from "../schemas/auth.schema";
import { handleApiError } from "../../../shared/utils";
import { LanguageSwitcher } from "../../../shared/components/layout";

export function LoginForm() {
  const { t } = useTranslation();
  const loginMutation = useLogin();
  const [errorMessage, setErrorMessage] = useState<string>("");
  const loginSchema = getLoginSchema(t);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    } as LoginFormData,
    onSubmit: async ({ value }) => {
      try {
        setErrorMessage("");
        await loginMutation.mutateAsync(value);
      } catch (error) {
        setErrorMessage(handleApiError(error));
      }
    },
  });

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          p: 2,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: "100%",
            position: "relative",
          }}
        >
          <Box sx={{ position: "absolute", top: 16, right: 16 }}>
            <LanguageSwitcher />
          </Box>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            {t("auth.login")}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ mb: 3 }}
          >
            {t("app.title")}
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <form.Field
                name="email"
                validators={{
                  onChange: loginSchema.shape.email,
                }}
              >
                {(field) => (
                  <TextField
                    fullWidth
                    label={t("auth.email")}
                    type="email"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    error={field.state.meta.errors.length > 0}
                    helperText={field.state.meta.errors[0]?.message?.toString()}
                    disabled={loginMutation.isPending}
                  />
                )}
              </form.Field>

              <form.Field
                name="password"
                validators={{
                  onChange: loginSchema.shape.password,
                }}
              >
                {(field) => (
                  <TextField
                    fullWidth
                    label={t("auth.password")}
                    type="password"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    error={field.state.meta.errors.length > 0}
                    helperText={field.state.meta.errors[0]?.message?.toString()}
                    disabled={loginMutation.isPending}
                  />
                )}
              </form.Field>

              <form.Field name="rememberMe">
                {(field) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.state.value}
                        onChange={(e) => field.handleChange(e.target.checked)}
                        disabled={loginMutation.isPending}
                      />
                    }
                    label={t("auth.rememberMe")}
                  />
                )}
              </form.Field>

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loginMutation.isPending}
                startIcon={
                  loginMutation.isPending && <CircularProgress size={20} />
                }
              >
                {loginMutation.isPending
                  ? t("common.loading")
                  : t("auth.login")}
              </Button>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}
