import { useState } from "react";
import { Modal } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { LuSearch } from "react-icons/lu";

import { DiscoverModal } from "@/components/friends/DiscoverModal";
import { FriendsListTab } from "@/components/friends/FriendsListTab";
import { IncomingRequestsTab } from "@/components/friends/IncomingRequestsTab";
import { OutgoingRequestsTab } from "@/components/friends/OutgoingRequestsTab";
import { Alert, Button, Tabs } from "@/components/ui";
import { useFriends } from "@/hooks";

type FriendsTab = "friends" | "incoming" | "outgoing";

export const Friends = () => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<FriendsTab>("friends");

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
			label: t("Friends.tabsFriends"),
		},
		{
			id: "incoming",
			label: t("Friends.tabsIncoming"),
		},
		{
			id: "outgoing",
			label: t("Friends.tabsOutgoing"),
		},
	];

	return (
		<div className="mx-auto max-w-page flex flex-col justify-center items-center w-full gap-6 px-4 py-6 sm:p-16 sm:gap-12">
			<header className="flex flex-col items-start gap-3 w-full px-3 sm:px-16">
				<div className="flex w-full items-center justify-between">
					<h1 className="font-display text-3xl font-bold tracking-tight text-default ">
						{t("Friends.title")}
					</h1>
					<Modal>
						<Button variant="ghost-soft" isIconOnly radius="full">
							<LuSearch />
						</Button>

						<DiscoverModal
							users={users}
							friends={friends}
							incomingRequests={incomingRequests}
							outgoingRequests={outgoingRequests}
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

				<p className="text-sm text-secondary sm:text-base">{t("Friends.description")}</p>
			</header>

			{error && (
				<Alert variant="danger" title={t("Friends.errorTitle")} onClose={clearError}>
					{error}
				</Alert>
			)}

			<div className="flex flex-col justify-center items-center gap-3 w-full p-4 max-w-content">
				<Tabs
					variant="default"
					items={tabs}
					selectedKey={activeTab}
					onSelectionChange={(key) => setActiveTab(key as FriendsTab)}
					className="w-full"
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
