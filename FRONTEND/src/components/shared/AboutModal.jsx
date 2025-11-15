import {
	Dialog,
	DialogContent,
	DialogTitle,
	IconButton,
	Box,
	Typography,
	Grid,
	Card,
	CardContent,
	Avatar,
	Button,
	Divider,
	Slide,
} from "@mui/material";
import { IconX, IconMail, IconPhone, IconBrandGithub } from "@tabler/icons";
import { forwardRef } from "react";

const Transition = forwardRef(function Transition(props, ref) {
	return <Slide direction="up" ref={ref} {...props} />;
});

const teamMembers = [
	{
		name: "Juan Pérez",
		role: "Líder del Proyecto",
		email: "juan.perez@example.com",
		phone: "+51 999 888 777",
		avatar: "JP",
		color: "#5b21b6",
	},
	{
		name: "María García",
		role: "Desarrolladora Frontend",
		email: "maria.garcia@example.com",
		phone: "+51 999 777 666",
		avatar: "MG",
		color: "#7c3aed",
	},
	{
		name: "Carlos López",
		role: "Desarrollador Backend",
		email: "carlos.lopez@example.com",
		phone: "+51 999 666 555",
		avatar: "CL",
		color: "#8b5cf6",
	},
	{
		name: "Ana Martínez",
		role: "Diseñadora UX/UI",
		email: "ana.martinez@example.com",
		phone: "+51 999 555 444",
		avatar: "AM",
		color: "#a78bfa",
	},
];

const AboutModal = ({ open, onClose }) => {
	return (
		<Dialog
			open={open}
			onClose={onClose}
			maxWidth="lg"
			fullWidth
			TransitionComponent={Transition}
			PaperProps={{
				sx: {
					borderRadius: 3,
					boxShadow: 24,
				},
			}}
		>
			<DialogTitle
				sx={{
					m: 0,
					p: 3,
					backgroundColor: (theme) => theme.palette.primary.main,
					color: "white",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
				}}
			>
				<Typography variant="h4" component="div" fontWeight={600}>
					Acerca de Nosotros
				</Typography>
				<IconButton
					aria-label="close"
					onClick={onClose}
					sx={{
						color: "white",
						"&:hover": {
							backgroundColor: "rgba(255, 255, 255, 0.1)",
						},
					}}
				>
					<IconX />
				</IconButton>
			</DialogTitle>

			<DialogContent sx={{ p: 4 }}>
				{/* Team Photo */}
				<Box
					sx={{
						mb: 4,
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
					}}
				>
					<Box
						component="img"
						src="/team/team-photo.svg"
						alt="Foto del Equipo"
						sx={{
							width: "100%",
							maxWidth: 600,
							height: "auto",
							borderRadius: 2,
							boxShadow: 3,
						}}
					/>
				</Box>

				<Divider sx={{ mb: 4 }}>
					<Typography variant="h5" color="primary" fontWeight={600}>
						Nuestro Equipo
					</Typography>
				</Divider>

				{/* Team Members Grid */}
				<Grid container spacing={3}>
					{teamMembers.map((member, index) => (
						<Grid item xs={12} sm={6} md={6} key={index}>
							<Card
								sx={{
									height: "100%",
									transition: "all 0.3s ease",
									"&:hover": {
										transform: "translateY(-8px)",
										boxShadow: 6,
									},
								}}
							>
								<CardContent sx={{ p: 3 }}>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											mb: 2,
										}}
									>
										<Avatar
											sx={{
												width: 70,
												height: 70,
												bgcolor: member.color,
												fontSize: "1.5rem",
												fontWeight: 600,
												mr: 2,
											}}
										>
											{member.avatar}
										</Avatar>
										<Box>
											<Typography variant="h6" fontWeight={600}>
												{member.name}
											</Typography>
											<Typography
												variant="body2"
												color="text.secondary"
												fontWeight={500}
											>
												{member.role}
											</Typography>
										</Box>
									</Box>

									<Divider sx={{ my: 2 }} />

									<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
										<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
											<IconMail size={18} color="#6b7280" />
											<Typography variant="body2" color="text.secondary">
												{member.email}
											</Typography>
										</Box>
										<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
											<IconPhone size={18} color="#6b7280" />
											<Typography variant="body2" color="text.secondary">
												{member.phone}
											</Typography>
										</Box>
									</Box>
								</CardContent>
							</Card>
						</Grid>
					))}
				</Grid>

				{/* Project Info */}
				<Box
					sx={{
						mt: 4,
						p: 3,
						backgroundColor: (theme) => theme.palette.grey[100],
						borderRadius: 2,
					}}
				>
					<Typography variant="h6" fontWeight={600} gutterBottom>
						Sobre el Proyecto
					</Typography>
					<Typography variant="body2" color="text.secondary" paragraph>
						Este proyecto fue desarrollado como parte del curso de Desarrollo de
						Aplicaciones Web. Nuestro equipo trabajó de manera colaborativa
						utilizando metodologías ágiles y las mejores prácticas de desarrollo
						de software.
					</Typography>
					<Typography variant="body2" color="text.secondary">
						<strong>Tecnologías utilizadas:</strong> React, Material-UI, Redux,
						React Router, Vite
					</Typography>
				</Box>

				{/* Close Button */}
				<Box
					sx={{
						mt: 4,
						display: "flex",
						justifyContent: "center",
					}}
				>
					<Button
						variant="contained"
						size="large"
						onClick={onClose}
						sx={{
							px: 6,
							py: 1.5,
							borderRadius: 2,
							textTransform: "none",
							fontSize: "1rem",
							fontWeight: 600,
							boxShadow: 2,
							"&:hover": {
								boxShadow: 4,
							},
						}}
					>
						Regresar
					</Button>
				</Box>
			</DialogContent>
		</Dialog>
	);
};

export default AboutModal;
