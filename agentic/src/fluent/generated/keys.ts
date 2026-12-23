import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    a1e710e0ccab58a4aa74a830e0b2ce8a: {
                        table: 'sn_aia_agent'
                        id: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '143c446d19d14114ab79f7ba81dcb18f'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '0f004609c0624b14a6ca55507cabdbdb'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '7b0894fc649e4a4f8f028c4c143aa093'
                    }
                    c50240146b0e59ab8069158763a6712e: {
                        table: 'sn_aia_usecase'
                        id: 'c50240146b0e59ab8069158763a6712e'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '7751377a59864ea4bb5fd8e2fc3b37b3'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'c15297b26c6d49f0a20ded34d1333c76'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: 'af522ed19ea24c1ab1ec5b42abe48bae'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: 'd8259ed1217b4171839d811a40d3b6f3'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '6adb274352be40558d3278a9639b15e1'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'cf0c9575cfce478387292b354781d0d4'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: 'b608bb523da847908267052c4d34338f'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'cc8c8bfbc74841608181a3056be60411'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '1896a7b88989463c801959eaf5a154a7'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ac7f836450b9446b8b04a0502b636c50'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'caf477d576c2489798963f011e75b56a'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '403e79def1664021847b7e3a81c72543'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '4b841f6b558b486bb548ddf478167c11'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '98936bd659a9425683182d7e7f611e6f'
                    }
                }
                composite: [
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0833a99bb0174154ae04ac69584cf91a'
                        key: {
                            name: 'x_snc_ai_incident/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '180805ee14a446fa9c9b71d7d384d8e6'
                        key: {
                            sys_security_acl: '6adb274352be40558d3278a9639b15e1'
                            sys_user_role: {
                                id: 'df39071d11144e818f70d42cfb0d897c'
                                key: {
                                    name: 'x_snc_ai_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cfe3ff96f374a1aa1fa9887a8b07310'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1eb1d97cd50a4f11b5616982d55c8801'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '23e86d4f50ac44f690a49e512a691508'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2f63a55baf594ca5bbb2fb738134df3f'
                        key: {
                            application_file: 'a00a3ab2655b4b3bb74858b85c917567'
                            source_artifact: 'e03a0cd7e39345ceb6ea9d239b10d6cd'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '32ffa2c925c640c296cc132a37e402e5'
                        key: {
                            agent: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '38627ea06344460e9dbb953d413e2685'
                        key: {
                            name: 'Incident Router specialists'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '47801898f85640e09aed09144569f283'
                        key: {
                            name: 'x_snc_ai_incident_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e229f1b693c40f4acb6065f2fdc3453'
                        key: {
                            sys_security_acl: 'd8259ed1217b4171839d811a40d3b6f3'
                            sys_user_role: {
                                id: 'df39071d11144e818f70d42cfb0d897c'
                                key: {
                                    name: 'x_snc_ai_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '507f979d3ba641e581d62f5dcbbea894'
                        key: {
                            application_file: 'cc1ac6af48ea4316bba57538217f9ad3'
                            source_artifact: 'e03a0cd7e39345ceb6ea9d239b10d6cd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b8f8b8f02fb4a37813a690525aced7f'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cb0f459e2e94d9fbffe78ab5d5d0b1b'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '6f7b81861ff349c897c02a9034728852'
                        key: {
                            target_id: 'c50240146b0e59ab8069158763a6712e'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '734865bd798e4b33be022e78fa0b0e1c'
                        key: {
                            sys_security_acl: '1896a7b88989463c801959eaf5a154a7'
                            sys_user_role: {
                                id: 'df39071d11144e818f70d42cfb0d897c'
                                key: {
                                    name: 'x_snc_ai_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '833429b0e6c446f4bb182d43ac24488d'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '868a1091c7d14425974a9aa705179484'
                        key: {
                            agent: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                            tool: 'a5cab417a4fd474db5d2334492d267aa'
                            name: 'x_snc_ai_incident_brief'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '87dace7faddc47c486ebb87b4fe924a3'
                        key: {
                            sys_security_acl: '143c446d19d14114ab79f7ba81dcb18f'
                            sys_user_role: {
                                id: 'df39071d11144e818f70d42cfb0d897c'
                                key: {
                                    name: 'x_snc_ai_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9158c0bbb4ef433caa573c27c116362e'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '948cd4bc0e244e5faa54b436155b965a'
                        key: {
                            sys_security_acl: 'caf477d576c2489798963f011e75b56a'
                            sys_user_role: {
                                id: 'df39071d11144e818f70d42cfb0d897c'
                                key: {
                                    name: 'x_snc_ai_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9757b5c400f340ec8ab79ade763ac80e'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a00a3ab2655b4b3bb74858b85c917567'
                        key: {
                            name: 'x_snc_ai_incident/bundle'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'a5cab417a4fd474db5d2334492d267aa'
                        key: {
                            name: 'x_snc_ai_incident_brief'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'a70a5f1d35f4427b865ef7b810204357'
                        key: {
                            agent: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                            tool: 'f9f1a91d38194f5aa885531b17d06390'
                            name: 'x_snc_ai_incident_inspect'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7870377383a47f98c02a42bc6e2af7c'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b81ed71426724bb190b8000e7ac3c73f'
                        key: {
                            name: 'x_snc_ai_incident_case'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: 'bf6ec11739eb4ae0a9360e09658f2b6c'
                        key: {
                            usecase_configuration: 'c50240146b0e59ab8069158763a6712e'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'cc1ac6af48ea4316bba57538217f9ad3'
                        key: {
                            endpoint: 'x_snc_ai_incident_assist.do'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'cc98dd2febc44745a209189dce4d1fa7'
                        key: {
                            agent: 'c50240146b0e59ab8069158763a6712e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dec63e98d1e140ff967260f3b3213e09'
                        key: {
                            name: 'x_snc_ai_incident_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'df39071d11144e818f70d42cfb0d897c'
                        key: {
                            name: 'x_snc_ai_incident.operator'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'e03a0cd7e39345ceb6ea9d239b10d6cd'
                        key: {
                            name: 'x_snc_ai_incident_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'e09f11be03f84ae3b018b4095d373cfc'
                        key: {
                            target_id: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e28f378e00df4671b394441b851a38f4'
                        key: {
                            application_file: '0833a99bb0174154ae04ac69584cf91a'
                            source_artifact: 'e03a0cd7e39345ceb6ea9d239b10d6cd'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'e4d7a117759745d99a92e5043acccfc4'
                        key: {
                            agent: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'f7d0db4af503447da8b71672eee94704'
                        key: {
                            agent: 'a1e710e0ccab58a4aa74a830e0b2ce8a'
                            team: {
                                id: '38627ea06344460e9dbb953d413e2685'
                                key: {
                                    name: 'Incident Router specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'f9f1a91d38194f5aa885531b17d06390'
                        key: {
                            name: 'x_snc_ai_incident_inspect'
                        }
                    },
                ]
            }
        }
    }
}
