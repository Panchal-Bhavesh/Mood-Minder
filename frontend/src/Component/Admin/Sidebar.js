import React from "react";
import { Link } from "react-router-dom";
import TreeView from '@material-ui/lab/TreeView';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import PostAddIcon from '@material-ui/icons/PostAdd';
import AddIcon from '@material-ui/icons/Add';
import ImportExportIcon from '@material-ui/icons/ImportExport';
import TreeItem from '@material-ui/lab/TreeItem';
import { Fragment } from "react";
import "./Sidebar.css"
import DashboardIcon from "@material-ui/icons/Dashboard";
import PeopleIcon from "@material-ui/icons/People";
import FeedbackIcon from "@material-ui/icons/Feedback";
const Sidebar = () => {
    return (       
        <Fragment>
                    <div class="sidebar-container">
                        <div id="sidebar" class="sidebar">
                            <Link>
                                <Link to="/admin/dashboard">
                                <p className="p4"> <span><DashboardIcon /></span>  Dashboard</p>
                                </Link>
                                <Link to="/admin/user">
                                <p className="p4"> <span><PeopleIcon /></span>  User</p>
                                </Link>
                                <TreeView
                                    defaultCollapseIcon={<ExpandMoreIcon />}
                                    defaultExpandIcon={<ImportExportIcon />}>
                                    <TreeItem nodeId="1" label="Activity" >
                                        <Link to="/admin/activity">
                                            <TreeItem nodeId="2" label="All" icon={<PostAddIcon />} />
                                        </Link>
                                        <Link to="/admin/activity/add">
                                            <TreeItem nodeId="3" label="Create" icon={<AddIcon />} />
                                        </Link>
                                    </TreeItem>
                                </TreeView>
                                <Link to="/admin/feedback/all">
                                <p className="p4"> <span><FeedbackIcon /></span>  Feedback</p>
                                </Link>
                            </Link>
                          
                        </div>
                    </div>
        </Fragment>
    )
}

export default Sidebar