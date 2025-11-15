/** biome-ignore-all lint/nursery/useUniqueElementIds: <explanation> */
import { useState } from "react";
import { Box, Menu, Button } from "@mui/material";
import { IconInfoCircle } from "@tabler/icons";
import AboutModal from "src/components/shared/AboutModal";

const AppDD = () => {
	const [anchorEl2, setAnchorEl2] = useState(null);
	const [openAboutModal, setOpenAboutModal] = useState(false);

	const handleClose2 = () => {
		setAnchorEl2(null);
	};

	const handleOpenAboutModal = () => {
		setOpenAboutModal(true);
	};

	const handleCloseAboutModal = () => {
		setOpenAboutModal(false);
	};

	return (
		<>
			<Box>
				{/* ------------------------------------------- */}
				{/* Message Dropdown */}
				{/* ------------------------------------------- */}
				<Menu
					id="msgs-menu"
					anchorEl={anchorEl2}
					keepMounted
					open={Boolean(anchorEl2)}
					onClose={handleClose2}
					anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
					transformOrigin={{ horizontal: "left", vertical: "top" }}
					sx={{
						"& .MuiMenu-paper": {
							width: "850px",
						},
						"& .MuiMenu-paper ul": {
							p: 0,
						},
					}}
				></Menu>
			</Box>
			{/* ------------------------------------------- */}
			{/* About Button */}
			{/* ------------------------------------------- */}
			<Button
				color="inherit"
				sx={{
					color: (theme) => theme.palette.text.secondary,
					fontWeight: 500,
					"&:hover": {
						backgroundColor: (theme) => theme.palette.action.hover,
					},
				}}
				variant="text"
				onClick={handleOpenAboutModal}
				startIcon={<IconInfoCircle size={20} />}
			>
				Acerca de
			</Button>

			{/* About Modal */}
			<AboutModal open={openAboutModal} onClose={handleCloseAboutModal} />
		</>
	);
};

export default AppDD;
