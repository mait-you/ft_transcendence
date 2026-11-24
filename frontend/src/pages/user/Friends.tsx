import { useState } from "react";
import { Modal } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuSearch } from "react-icons/lu";

import { DiscoverModal } from "@/components/friends/DiscoverModal";
import { FriendsListTab } from "@/components/friends/FriendsListTab";
import { IncomingRequestsTab } from "@/components/friends/IncomingRequestsTab";
import { OutgoingRequestsTab } from "@/components/friends/OutgoingRequestsTab";
import { Alert, Breadcrumbs, Button, Tabs } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useFriends } from "@/hooks";

type FriendsTab = "friends" | "incoming" | "outgoing";

export const Friends = () => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<FriendsTab>("friends");
	const [search, setSearch] = useState("");

	const {
		friends,
		incomingRequests,
		outgoingRequests,
		users,
		loading,
		isSaving,
		error,
		clearError,
		sendRequest,
		acceptRequest,
		rejectRequest,
		cancelRequest,
		unfriend,
	} = useFriends();

	const tabs = [
		{
			id: "friends",
			label: `${t("Friends.tabs.friends", { defaultValue: "Friends" })} (${friends.length})`,
		},
		{
			id: "incoming",
			label: `${t("Friends.tabs.incoming", { defaultValue: "Requests" })} (${incomingRequests.length})`,
		},
		{
			id: "outgoing",
			label: `${t("Friends.tabs.outgoing", { defaultValue: "Sent" })} (${outgoingRequests.length})`,
		},
	];

	return (
		<div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 py-6">
			<Breadcrumbs
				items={[
					{
						id: "home",
						label: t("Home.badge", { defaultValue: "Home" }),
						href: ROUTES.HOME,
					},
					{
						id: "friends",
						label: t("Friends.title", { defaultValue: "Friends" }),
					},
				]}
			/>

			<header className="mx-auto flex flex-col items-start gap-3">
				<div className="flex w-full items-center justify-between">
					<h1 className="font-display text-3xl font-bold tracking-tight text-default sm:text-4xl">
						{t("Friends.title", { defaultValue: "Friends" })}
					</h1>
					<Modal>
						<Button variant="ghost-soft" size="sm" isIconOnly radius="full">
							<LuSearch />
						</Button>

						<DiscoverModal
							users={users}
							friends={friends}
							incomingRequests={incomingRequests}
							outgoingRequests={outgoingRequests}
							search={search}
							onSearchChange={setSearch}
							loading={loading}
							isSaving={isSaving}
							error={error}
							clearError={clearError}
							sendRequest={sendRequest}
							acceptRequest={acceptRequest}
							rejectRequest={rejectRequest}
							cancelRequest={cancelRequest}
							unfriend={unfriend}
						/>
					</Modal>
				</div>

				<p className="text-sm text-secondary sm:text-base">
					{t("Friends.description", {
						defaultValue:
							"Manage your friends, requests, and connect with other users.",
					})}
				</p>
			</header>

			{error && (
				<Alert
					variant="danger"
					title={t("Friends.errorTitle", { defaultValue: "Something went wrong" })}
					onClose={clearError}
				>
					{error}
				</Alert>
			)}

			<div className="flex flex-col justify-center items-center gap-3 px-5">
				<Tabs
					fitContent
					items={tabs}
					selectedKey={activeTab}
					onSelectionChange={(key) => setActiveTab(key as FriendsTab)}
				/>

				{activeTab === "friends" && (
					<FriendsListTab
						friends={friends}
						loading={loading}
						isSaving={isSaving}
						unfriend={unfriend}
					/>
				)}

				{activeTab === "incoming" && (
					<IncomingRequestsTab
						incomingRequests={incomingRequests}
						loading={loading}
						isSaving={isSaving}
						acceptRequest={acceptRequest}
						rejectRequest={rejectRequest}
					/>
				)}

				{activeTab === "outgoing" && (
					<OutgoingRequestsTab
						outgoingRequests={outgoingRequests}
						loading={loading}
						isSaving={isSaving}
						cancelRequest={cancelRequest}
					/>
				)}
			</div>
		</div>
	);
};

export default Friends;
