ssh group_project_server
mysqldump myappdb > /var/www/myappdb_backup_version09.sql
exit
scp root@group_project_server:/var/www/myappdb_backup_version09.sql ~/Downloads/