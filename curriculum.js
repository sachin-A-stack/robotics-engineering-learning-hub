/* Curriculum metadata and lesson content for the Robotics Engineering Learning Hub. */
window.CURRICULUM = [
  {id:'00',slug:'start-here',title:'Start Here',level:'Beginner',status:'full',description:'Understand the robotics engineering landscape and learn how to study with this hub.',topics:['What robotics engineering includes','Robot system lifecycle','Software, electronics and mechanical integration','How to use this learning path'],lessons:['robot-lifecycle']},
  {id:'01',slug:'development-setup',title:'Development Setup',level:'Beginner',status:'full',description:'Prepare a safe, reproducible Ubuntu-based development environment for robotics.',topics:['Ubuntu and Linux basics','Terminal and filesystem','VS Code and Git','Python environments','C++ toolchain and CMake','ROS 2 workspaces and colcon'],lessons:['ubuntu-setup','git-tooling']},
  {id:'02',slug:'programming',title:'Programming for Robotics',level:'Beginner → Advanced',status:'intro',description:'Build strong programming foundations with Python, C, C++, software design and problem solving.',topics:['Python fundamentals and OOP','C fundamentals and memory','Modern C++ and STL','Data structures and algorithms','Testing, debugging and software design'],lessons:[]},
  {id:'03',slug:'mathematics',title:'Mathematics for Robotics',level:'Beginner → Advanced',status:'intro',description:'Learn the mathematics used to represent, transform, estimate and control robot motion.',topics:['Algebra and trigonometry','Vectors and matrices','Linear algebra','Rotation matrices, Euler angles and quaternions','Calculus and differential equations','Probability, statistics and optimization'],lessons:[]},
  {id:'04',slug:'robotics-fundamentals',title:'Robotics Fundamentals',level:'Beginner',status:'intro',description:'Understand robot anatomy, motion, joints, coordinate frames, kinematics and dynamics.',topics:['Robot anatomy and degrees of freedom','Links, joints and end effectors','Coordinate frames','Forward and inverse kinematics','Velocity, acceleration, force and torque','Workspace and singularities'],lessons:[]},
  {id:'05',slug:'electronics',title:'Electronics for Robotics',level:'Beginner → Intermediate',status:'intro',description:'Understand circuits, power, sensors, actuators and communication buses used in robots.',topics:['Voltage, current, resistance and power','Analog and digital electronics','PWM, ADC and GPIO','Sensors and signal conditioning','DC, servo, stepper and BLDC motors','UART, I²C, SPI and CAN','Power distribution and circuit protection'],lessons:[]},
  {id:'06',slug:'mechanical-design',title:'Mechanical Design',level:'Beginner → Advanced',status:'intro',description:'Design robot structures, transmissions, mechanisms and assemblies using CAD.',topics:['Engineering drawing and tolerances','Materials and mechanical properties','Bearings, shafts, gears and linkages','Torque, load and power calculations','FreeCAD and Fusion 360 workflows','Assembly design and design for manufacture'],lessons:[]},
  {id:'07',slug:'ros2',title:'ROS 2',level:'Beginner → Advanced',status:'intro',description:'Learn ROS 2 architecture and create Python and C++ nodes that communicate through the ROS graph.',topics:['ROS 2 architecture and DDS','Nodes, topics, services and actions','rclpy and rclcpp','Parameters, launch and custom interfaces','QoS, executors and callback groups','colcon, rosdep, rosbag and debugging'],lessons:['ros2-node-topic','ros2-python-publisher','ros2-cpp-publisher']},
  {id:'08',slug:'robot-description',title:'Robot Description: URDF, Xacro and SDF',level:'Intermediate',status:'planned',description:'Describe robot geometry, joints, inertial properties and simulation models.',topics:['URDF links and joints','Visual, collision and inertial geometry','Xacro macros and reusable descriptions','SDF worlds and models','Robot state and joint limits'],lessons:[]},
  {id:'09',slug:'tf2-rviz',title:'TF2 and RViz',level:'Intermediate',status:'planned',description:'Represent coordinate frames and inspect robot state and sensor data visually.',topics:['Frames and transforms','Static and dynamic broadcasters','Transform listeners','TF trees and time','robot_state_publisher','RViz displays and debugging'],lessons:[]},
  {id:'10',slug:'gazebo',title:'Gazebo Simulation',level:'Intermediate',status:'planned',description:'Create simulation worlds, spawn robots, configure physics and connect sensors to ROS 2.',topics:['Modern Gazebo architecture','Worlds, models and SDF','Physics, collisions and friction','LiDAR, camera, depth and IMU sensors','Gazebo systems and plugins','ros_gz_bridge and simulation workflows'],lessons:[]},
  {id:'11',slug:'control-systems',title:'Control Systems',level:'Intermediate → Advanced',status:'planned',description:'Understand feedback, PID, motor control, odometry and trajectory generation.',topics:['Open-loop and closed-loop control','Feedback and stability','PID controllers and tuning','Differential-drive kinematics','Position, velocity and effort control','Trajectory generation'],lessons:[]},
  {id:'12',slug:'ros2-control',title:'ros2_control',level:'Advanced',status:'planned',description:'Connect ROS 2 controllers to simulated and physical robot hardware.',topics:['Controller manager','Hardware interfaces','Joint state broadcaster','Joint trajectory and diff-drive controllers','Gazebo integration','Custom hardware interfaces'],lessons:[]},
  {id:'13',slug:'sensor-fusion',title:'Sensor Fusion and State Estimation',level:'Advanced',status:'planned',description:'Calibrate sensors, model uncertainty and estimate robot motion and state.',topics:['Sensor noise and calibration','Encoder odometry and IMU','Time and frame synchronization','Kalman and extended Kalman filters','robot_localization','Pose and state estimation'],lessons:[]},
  {id:'14',slug:'navigation',title:'Autonomous Navigation with Nav2',level:'Advanced',status:'planned',description:'Build mobile robots that map, localize, plan paths and navigate safely.',topics:['SLAM and occupancy grids','AMCL and localization','Costmaps and robot footprint','Global and local planners','Behavior trees and recovery','Waypoint and autonomous navigation'],lessons:[]},
  {id:'15',slug:'moveit',title:'Robot Manipulation with MoveIt 2',level:'Advanced',status:'planned',description:'Configure manipulators and plan collision-aware trajectories for robotic arms.',topics:['MoveIt 2 architecture','SRDF and configuration','Kinematics and inverse kinematics','Planning scenes and collision checking','OMPL and trajectory planning','Grippers and pick-and-place'],lessons:[]},
  {id:'16',slug:'computer-vision',title:'Computer Vision for Robotics',level:'Intermediate → Advanced',status:'planned',description:'Process camera data and build perception pipelines connected to ROS 2.',topics:['Image formation and camera models','OpenCV image processing','Camera calibration','Object tracking and detection','Depth and stereo vision','Point clouds, visual odometry and SLAM'],lessons:[]},
  {id:'17',slug:'embedded-robotics',title:'Embedded Robotics',level:'Intermediate → Advanced',status:'planned',description:'Program microcontrollers and connect sensors and actuators to robot software.',topics:['Arduino, ESP32 and STM32','Embedded C and C++','GPIO, timers, PWM and interrupts','FreeRTOS fundamentals','micro-ROS','Firmware debugging and PCB integration'],lessons:[]},
  {id:'18',slug:'ai-robotics',title:'AI for Robotics',level:'Advanced',status:'planned',description:'Apply machine learning and intelligent perception to robot decision making.',topics:['Machine learning foundations','Neural networks and deep learning','Vision-based AI','Reinforcement learning','Imitation and robot learning','Language-guided robot tasks'],lessons:[]},
  {id:'19',slug:'advanced-robotics',title:'Advanced Robotics Engineering',level:'Advanced',status:'planned',description:'Develop reliable, testable and deployable robotics software systems.',topics:['Distributed robotics systems','Real-time systems','Docker and reproducible deployment','CI and automated testing','Profiling and performance','Diagnostics, logging and security'],lessons:[]},
  {id:'20',slug:'specializations',title:'Robotics Specializations',level:'Advanced',status:'planned',description:'Explore robotics domains and the specialized engineering stacks they use.',topics:['Mobile and industrial robotics','AMRs and warehouse robotics','Drones and PX4','Humanoid and legged robotics','Underwater and agricultural robotics','Space, medical and multi-robot systems'],lessons:[]},
  {id:'21',slug:'projects',title:'Projects and Capstone',level:'Beginner → Advanced',status:'intro',description:'Apply each learning stage through projects with measurable acceptance criteria.',topics:['Beginner ROS 2 exercises','Differential-drive mobile robot','Sensor-integrated embedded robot','Autonomous navigation robot','6-DOF manipulator','Integrated capstone system'],lessons:[]}
];

window.LESSONS = {
  'robot-lifecycle': {
    module:'00',title:'How a Robot System Works',level:'Beginner',time:'25 min',status:'full',summary:'Understand the complete loop that connects sensing, software decisions, control and physical motion.',
    sections:`
      <section><h2>1. The big picture</h2><p>A robot is not just a motor controlled by a program. It is a system that measures the world, estimates what is happening, chooses an action, sends commands to actuators and checks the result.</p><img class="lesson-diagram" src="assets/robot-loop.svg" alt="Robot system loop from sensors through perception, planning, control and actuators, with feedback."/><p class="caption">A simplified robot feedback loop. Real systems may split these blocks across multiple computers and ROS 2 nodes.</p></section>
      <section><h2>2. The main stages</h2><ol><li><strong>Sensing:</strong> read measurements from encoders, IMUs, cameras, LiDAR or switches.</li><li><strong>Perception:</strong> convert raw measurements into useful information, such as an obstacle location.</li><li><strong>Decision and planning:</strong> decide the goal and calculate a route or motion.</li><li><strong>Control:</strong> convert the desired motion into actuator commands.</li><li><strong>Actuation:</strong> motors and mechanisms create physical movement.</li><li><strong>Feedback:</strong> sensors measure the result so the next command can be corrected.</li></ol></section>
      <section><h2>3. Example: a mobile robot avoiding an obstacle</h2><p>A LiDAR reports a nearby obstacle. A perception node identifies the blocked area. A planner selects a safe path. A controller calculates wheel velocities. The motor drivers apply those commands. Wheel encoders and LiDAR provide feedback.</p><div class="callout"><strong>Engineering connection</strong><p>ROS 2 can connect the software components. The motor driver and microcontroller handle low-level electrical control. The chassis, wheels and gearbox determine what movement is physically possible.</p></div></section>
      <section><h2>4. Quick check</h2><p>Before writing code, ask: What is the robot measuring? Which component interprets the measurement? Which component decides what to do? Which component physically applies the command? How will success be measured?</p></section>
      <section><h2>5. Hands-on task</h2><p>Choose a two-wheel robot and draw its data path from an ultrasonic sensor to a motor driver. Label the sensor, decision logic, motor command and feedback path. Add one possible failure at each stage.</p><h3>Acceptance criteria</h3><ul><li>Your diagram has at least one sensor and two actuators.</li><li>You distinguish sensor measurements from motor commands.</li><li>You show a feedback path.</li></ul></section>
      <section><h2>6. Tanglish summary</h2><p>Robot-na motor mattum illa. Sensor world-a measure pannum; software andha data-va understand pannum; planner enna seiyanum-nu decide pannum; controller motor command calculate pannum; actuator movement create pannum. Apram feedback moolama robot result correct-a irukka-nu check pannum.</p></section>`,
    quiz:{question:'Which stage converts a desired motion into actuator commands?',options:['Perception','Control','Mechanical design','Mapping'],answer:1,explanation:'The controller converts the desired motion or setpoint into commands that the actuator interface can apply.'}
  },
  'ubuntu-setup': {
    module:'01',title:'Check Your Ubuntu Robotics Environment',level:'Beginner',time:'30 min',status:'full',summary:'Identify your Ubuntu release, kernel, architecture, ROS 2 distribution and available tools before installing anything.',
    sections:`
      <section><h2>1. Why environment checks matter</h2><p>Robotics packages depend on specific combinations of Ubuntu, ROS 2, Gazebo and compiler versions. A command copied from a different release can fail or install an incompatible package. First inspect the machine; then choose the matching guide.</p></section>
      <section><h2>2. Inspect Ubuntu and architecture</h2><p>Open a terminal and run:</p><pre><code>lsb_release -a
uname -m
uname -r</code></pre><h3>Illustrative output</h3><pre class="output"><code>Description:    Ubuntu 24.04.3 LTS
Release:        24.04
Codename:       noble
x86_64
6.8.0-xx-generic</code></pre><p class="caption">Example only. Your release, kernel and architecture will differ. The exact kernel string depends on installed updates.</p></section>
      <section><h2>3. Inspect ROS 2</h2><pre><code>echo "$ROS_DISTRO"
which ros2
ros2 --help</code></pre><h3>Illustrative output</h3><pre class="output"><code>lyrical
/opt/ros/lyrical/bin/ros2
usage: ros2 [-h] ...</code></pre><p>If <code>ROS_DISTRO</code> is empty, ROS may not be installed or its setup file may not be sourced in this terminal. Do not assume it is broken until you check your shell setup.</p></section>
      <section><h2>4. Inspect common development tools</h2><pre><code>python3 --version
g++ --version
cmake --version
git --version
code --version</code></pre><p>These commands report installed versions. If a command is not found, record that result rather than installing a random version from a tutorial.</p></section>
      <section><h2>5. Record your environment</h2><p>Create a small text file so later debugging has context:</p><pre><code>mkdir -p ~/robotics-notes
echo "Ubuntu: $(. /etc/os-release && echo $PRETTY_NAME)" > ~/robotics-notes/environment.txt
echo "Architecture: $(uname -m)" >> ~/robotics-notes/environment.txt
echo "ROS_DISTRO: \${ROS_DISTRO:-not-sourced-or-not-installed}" >> ~/robotics-notes/environment.txt
cat ~/robotics-notes/environment.txt</code></pre><h3>Illustrative output</h3><pre class="output"><code>Ubuntu: Ubuntu 24.04.3 LTS
Architecture: x86_64
ROS_DISTRO: lyrical</code></pre><p>This output is illustrative. Use the actual values printed by your computer.</p></section>
      <section><h2>6. Installation safety</h2><div class="callout warning"><strong>Before installing ROS or Gazebo</strong><p>Check the official compatibility matrix first. Do not mix binary packages from different ROS distributions. Avoid running copied commands with <code>sudo</code> until you understand what repositories and packages they modify.</p></div></section>
      <section><h2>7. Practical task</h2><p>Run all commands above and write down your Ubuntu version, CPU architecture, ROS distribution and compiler version.</p><h3>Acceptance criteria</h3><ul><li>You can identify your Ubuntu codename.</li><li>You can tell whether ROS 2 is installed and sourced.</li><li>You have saved an environment report.</li></ul></section>
      <section><h2>8. Tanglish summary</h2><p>Robotics setup panna first version check pannanum. Ubuntu version, architecture, ROS distro, Python, compiler, CMake ellam identify pannitu thaan install guide choose pannanum. Vera Ubuntu/ROS version-ku kudutha command-a blindly copy panna koodathu.</p></section>`,
    quiz:{question:'What should you do before installing a ROS 2 + Gazebo combination?',options:['Copy the newest command from any blog','Check the official compatibility matrix for your OS and ROS distribution','Install every Gazebo version','Delete the existing ROS setup'],answer:1,explanation:'The supported Ubuntu, ROS 2 and Gazebo pairing determines which packages and instructions are appropriate.'}
  },
  'git-tooling': {
    module:'01',title:'Git, VS Code and Workspace Basics',level:'Beginner',time:'35 min',status:'full',summary:'Create a clean project folder, initialize Git and understand a basic commit workflow.',
    sections:`
      <section><h2>1. Why version control matters</h2><p>Robotics projects contain launch files, robot descriptions, configuration, source code and test assets. Git records changes so you can review what changed and return to a known working version.</p></section>
      <section><h2>2. Create a project workspace</h2><pre><code>mkdir -p ~/robotics_projects
cd ~/robotics_projects
mkdir mobile_robot
cd mobile_robot
mkdir docs src config tests</code></pre><h3>Expected directory structure</h3><pre class="output"><code>mobile_robot/
├── config/
├── docs/
├── src/
└── tests/</code></pre></section>
      <section><h2>3. Initialize Git</h2><pre><code>git init -b main
git status</code></pre><h3>Illustrative output</h3><pre class="output"><code>Initialized empty Git repository in .../mobile_robot/.git/
On branch main
No commits yet
nothing to commit (create/copy files and use "git add" to track)</code></pre><p>Exact wording varies by Git version and directory path.</p></section>
      <section><h2>4. Add a README and first commit</h2><pre><code>printf "# Mobile Robot\n\nLearning project for ROS 2.\n" > README.md
git add README.md
git commit -m "Add project README"
git log --oneline</code></pre><div class="callout"><strong>Good habit</strong><p>Make small commits that describe one logical change. Do not commit passwords, API keys, private keys or large generated build folders.</p></div></section>
      <section><h2>5. Useful VS Code workflow</h2><p>Open the current folder in VS Code:</p><pre><code>code .</code></pre><p>Use the integrated terminal from the same project folder. Keep source files, configuration and documentation organized rather than putting everything in one directory.</p></section>
      <section><h2>6. Hands-on task</h2><p>Create a repository called <code>robotics-practice</code>, add a README describing your robot idea, and make one commit. Then edit the README and inspect the difference.</p><pre><code>git diff</code></pre><h3>Acceptance criteria</h3><ul><li><code>git status</code> shows a clean working tree after committing.</li><li><code>git log --oneline</code> shows your commit.</li><li>You can explain the difference between <code>git add</code> and <code>git commit</code>.</li></ul></section>
      <section><h2>7. Tanglish summary</h2><p>Git-na project history maintain panna use aagum. <code>git add</code> changes-a next commit-ku prepare pannum; <code>git commit</code> snapshot save pannum. Small meaningful commits use panna debugging and collaboration easy aagum.</p></section>`,
    quiz:{question:'Which command records the staged changes as a repository snapshot?',options:['git status','git commit','git diff','git init'],answer:1,explanation:'git commit creates a new commit from the changes staged in the index.'}
  },
  'ros2-node-topic': {
    module:'07',title:'ROS 2 Nodes and Topics',level:'Beginner',time:'40 min',status:'full',summary:'Understand nodes, topics, publishers and subscribers, then inspect a running ROS graph.',
    sections:`
      <section><h2>1. What is a node?</h2><p>A ROS 2 node is a process-level unit of computation. A node may read sensors, estimate state, plan motion, control motors or expose a service. A robot application is usually made of multiple nodes with clear responsibilities.</p><img class="lesson-diagram" src="assets/ros-graph.svg" alt="Publisher node sends messages over the chatter topic to a subscriber node."/><p class="caption">One publisher sends messages on a topic; a subscriber receives messages from that topic.</p></section>
      <section><h2>2. What is a topic?</h2><p>A topic is a named communication channel for streams of messages. Publishers write messages; subscribers receive messages. Both ends must use compatible message types and compatible Quality of Service settings.</p><ul><li><code>/chatter</code> is a topic name.</li><li><code>std_msgs/msg/String</code> is a message type.</li><li>A node can publish to or subscribe to many topics.</li></ul></section>
      <section><h2>3. Inspect a ROS 2 graph</h2><p>In terminal A, start a demo talker if the package is installed:</p><pre><code>ros2 run demo_nodes_cpp talker</code></pre><p>In terminal B, inspect the graph:</p><pre><code>ros2 node list
ros2 topic list
ros2 topic info /chatter
ros2 topic echo /chatter</code></pre><h3>Illustrative output</h3><pre class="output"><code>/talker
/chatter
/parameter_events
/rosout

Type: std_msgs/msg/String
Publisher count: 1
Subscription count: 1

data: 'Hello World: 5'</code></pre><p class="caption">Illustrative output only. Node names, topic counts and message counters depend on the running demo and ROS distribution.</p></section>
      <section><h2>4. Helpful CLI commands</h2><pre><code>ros2 node info /talker
ros2 topic hz /chatter
ros2 topic type /chatter
ros2 interface show std_msgs/msg/String</code></pre><p>These commands help inspect graph connections, message frequency and interface definitions.</p></section>
      <section><h2>5. Common problems</h2><ul><li><strong>Topic missing:</strong> check that publisher and subscriber processes are running and that the environment is sourced.</li><li><strong>No messages:</strong> inspect publisher count, subscriber count, topic type and QoS.</li><li><strong>Different ROS domains:</strong> confirm <code>ROS_DOMAIN_ID</code> is the same across terminals when discovering each other on a network.</li><li><strong>Wrong topic name:</strong> ROS names are case-sensitive and namespaces can change the final topic name.</li></ul></section>
      <section><h2>6. Hands-on task</h2><p>Run the talker and listener examples from the ROS 2 demo nodes package. Inspect the node list, topic list, topic type and message rate. Write down which node publishes and which node subscribes.</p><h3>Acceptance criteria</h3><ul><li>You can identify a node and a topic separately.</li><li>You can inspect the message type.</li><li>You can see messages arriving on <code>/chatter</code>.</li></ul></section>
      <section><h2>7. Tanglish summary</h2><p>Node-na oru work seiyura ROS 2 program unit. Topic-na messages flow aagura named channel. Publisher data send pannum; subscriber receive pannum. <code>ros2 node list</code>, <code>ros2 topic list</code>, <code>ros2 topic echo</code> commands use panni graph-a inspect pannalaam.</p></section>`,
    quiz:{question:'Which statement correctly describes a ROS 2 topic?',options:['A topic is a physical cable','A topic carries a stream of typed messages between publishers and subscribers','A topic is always a service request','A topic is the same thing as a Linux folder'],answer:1,explanation:'Topics carry typed message streams with publisher/subscriber communication semantics.'}
  },
  'ros2-python-publisher': {
    module:'07',title:'Create a ROS 2 Python Publisher',level:'Beginner',time:'55 min',status:'full',summary:'Create a small rclpy node that publishes a String message on a topic at a fixed interval.',
    sections:`
      <section><h2>1. What you will build</h2><p>You will create a Python node named <code>talker</code>. It publishes a message on <code>/chatter</code> every second. A second terminal can inspect the topic.</p></section>
      <section><h2>2. Create a Python package</h2><p>Open a terminal where your ROS 2 environment is sourced:</p><pre><code>mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python py_topic_demo --dependencies rclpy std_msgs</code></pre><p>This generates a package skeleton and declares runtime dependencies.</p></section>
      <section><h2>3. Write the publisher node</h2><p>Create <code>~/ros2_ws/src/py_topic_demo/py_topic_demo/talker.py</code>:</p><pre><code>import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class Talker(Node):
    def __init__(self):
        super().__init__('talker')
        self.publisher = self.create_publisher(String, 'chatter', 10)
        self.counter = 0
        self.timer = self.create_timer(1.0, self.publish_message)

    def publish_message(self):
        message = String()
        message.data = f'Hello Robotics: {self.counter}'
        self.publisher.publish(message)
        self.get_logger().info(f'Publishing: "{message.data}"')
        self.counter += 1


def main(args=None):
    rclpy.init(args=args)
    node = Talker()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()</code></pre></section>
      <section><h2>4. Register the executable</h2><p>Open the package's <code>setup.py</code>. Add this entry inside <code>entry_points</code>:</p><pre><code>entry_points={
    'console_scripts': [
        'talker = py_topic_demo.talker:main',
    ],
},</code></pre><p>Keep the rest of the generated setup.py file intact.</p></section>
      <section><h2>5. Build and run</h2><pre><code>cd ~/ros2_ws
rosdep install --from-paths src --ignore-src -r -y
colcon build --packages-select py_topic_demo
source install/setup.bash
ros2 run py_topic_demo talker</code></pre><h3>Illustrative terminal output</h3><pre class="output"><code>[INFO] [talker]: Publishing: "Hello Robotics: 0"
[INFO] [talker]: Publishing: "Hello Robotics: 1"
[INFO] [talker]: Publishing: "Hello Robotics: 2"</code></pre><p class="caption">This is the expected shape of the output, not a claim that this code was executed on your computer. Timestamps and log prefixes vary.</p></section>
      <section><h2>6. Verify from another terminal</h2><pre><code>source /opt/ros/$ROS_DISTRO/setup.bash
source ~/ros2_ws/install/setup.bash
ros2 topic echo /chatter</code></pre><h3>Illustrative output</h3><pre class="output"><code>data: 'Hello Robotics: 0'
---
data: 'Hello Robotics: 1'
---</code></pre><p>Stop the publisher with <code>Ctrl+C</code>.</p></section>
      <section><h2>7. Understand the important lines</h2><ul><li><code>Node</code> is the base class for a ROS 2 Python node.</li><li><code>create_publisher(String, 'chatter', 10)</code> creates a publisher with a queue depth of 10.</li><li><code>create_timer(1.0, ...)</code> schedules the callback approximately every second.</li><li><code>publish(message)</code> sends the message on the topic.</li><li><code>rclpy.spin(node)</code> keeps processing callbacks until shutdown.</li></ul></section>
      <section><h2>8. Troubleshooting</h2><ul><li><strong>Executable not found:</strong> confirm the console script name, rebuild, and source <code>install/setup.bash</code>.</li><li><strong>Module import error:</strong> confirm <code>talker.py</code> is inside the Python package directory and that the package contains <code>__init__.py</code>.</li><li><strong>Package dependency error:</strong> run <code>rosdep install</code> from the workspace root after sourcing the ROS environment.</li><li><strong>Topic not visible:</strong> check that the node is running and inspect <code>ros2 node list</code>.</li></ul></section>
      <section><h2>9. Assignment</h2><p>Change the message so it publishes your own robot status, such as <code>Robot state: idle</code>. Add a second field to your Python logic (for example, a counter or state string) and explain how the timer controls the publish frequency.</p></section>
      <section><h2>10. Tanglish summary</h2><p>Indha node <code>rclpy</code> use panni create aaguthu. Publisher create pannitu timer callback every 1 second execute aagum. Callback String message fill panni <code>/chatter</code> topic-la publish pannum. Vera terminal-la <code>ros2 topic echo</code> use panni data varudha-nu verify pannalaam.</p></section>`,
    quiz:{question:'What does create_timer(1.0, callback) do in this example?',options:['Runs the callback once immediately','Schedules the callback at approximately one-second intervals','Creates a one-second ROS topic','Waits for a service response'],answer:1,explanation:'The timer schedules its callback periodically using the node executor; the interval is 1.0 seconds.'}
  },
  'ros2-cpp-publisher': {
    module:'07',title:'Create a ROS 2 C++ Publisher',level:'Beginner',time:'60 min',status:'full',summary:'Build an rclcpp node that publishes a String message on /chatter at one-second intervals.',
    sections:`
      <section><h2>1. Create an ament_cmake package</h2><pre><code>mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_cmake cpp_topic_demo --dependencies rclcpp std_msgs</code></pre></section>
      <section><h2>2. Create the source file</h2><p>Create <code>~/ros2_ws/src/cpp_topic_demo/src/talker.cpp</code>:</p><pre><code>#include &lt;chrono&gt;
#include &lt;memory&gt;
#include &lt;string&gt;

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class Talker : public rclcpp::Node
{
public:
  Talker() : Node("talker"), count_(0)
  {
    publisher_ = create_publisher&lt;std_msgs::msg::String&gt;("chatter", 10);
    timer_ = create_wall_timer(
      1s, std::bind(&amp;Talker::publish_message, this));
  }

private:
  void publish_message()
  {
    auto message = std_msgs::msg::String();
    message.data = "Hello Robotics: " + std::to_string(count_++);
    publisher_-&gt;publish(message);
    RCLCPP_INFO(get_logger(), "Publishing: '%s'", message.data.c_str());
  }

  rclcpp::Publisher&lt;std_msgs::msg::String&gt;::SharedPtr publisher_;
  rclcpp::TimerBase::SharedPtr timer_;
  int count_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared&lt;Talker&gt;());
  rclcpp::shutdown();
  return 0;
}</code></pre></section>
      <section><h2>3. Update CMakeLists.txt</h2><p>Keep the generated file and add the following executable configuration after <code>find_package</code> declarations:</p><pre><code>add_executable(talker src/talker.cpp)
ament_target_dependencies(talker rclcpp std_msgs)

install(TARGETS
  talker
  DESTINATION lib/\${PROJECT_NAME}
)</code></pre><p>Ensure the file also contains <code>find_package(ament_cmake REQUIRED)</code>, <code>find_package(rclcpp REQUIRED)</code>, <code>find_package(std_msgs REQUIRED)</code>, and ends with <code>ament_package()</code>.</p></section>
      <section><h2>4. Build and run</h2><pre><code>cd ~/ros2_ws
rosdep install --from-paths src --ignore-src -r -y
colcon build --packages-select cpp_topic_demo
source install/setup.bash
ros2 run cpp_topic_demo talker</code></pre><h3>Illustrative terminal output</h3><pre class="output"><code>[INFO] [talker]: Publishing: 'Hello Robotics: 0'
[INFO] [talker]: Publishing: 'Hello Robotics: 1'
[INFO] [talker]: Publishing: 'Hello Robotics: 2'</code></pre><p class="caption">Illustrative output only. The exact logger prefix and timestamps vary by ROS 2 release.</p></section>
      <section><h2>5. Verify the topic</h2><p>In another terminal, source the workspace and run:</p><pre><code>source /opt/ros/$ROS_DISTRO/setup.bash
source ~/ros2_ws/install/setup.bash
ros2 topic echo /chatter</code></pre></section>
      <section><h2>6. Understand the C++ design</h2><ul><li>The class inherits from <code>rclcpp::Node</code>.</li><li>The publisher is held in a shared pointer so it remains alive with the node.</li><li>The wall timer invokes the member callback periodically.</li><li><code>RCLCPP_INFO</code> writes a ROS log message.</li><li><code>rclcpp::spin</code> runs the executor until shutdown.</li></ul></section>
      <section><h2>7. Debugging checklist</h2><ul><li>Check compiler errors before running the executable.</li><li>Confirm the source file path matches CMakeLists.txt.</li><li>Ensure all required packages are found with <code>find_package</code> and <code>ament_target_dependencies</code>.</li><li>Re-source the workspace after a successful build.</li><li>Use <code>ros2 topic info /chatter</code> to inspect publisher and subscriber counts.</li></ul></section>
      <section><h2>8. Assignment</h2><p>Change the publishing period to 500 milliseconds and change the message to include a robot mode. Explain why a faster publish period does not automatically make a physical motor respond faster.</p></section>
      <section><h2>9. Tanglish summary</h2><p><code>rclcpp::Node</code> inherit panni Talker class create pannrom. Publisher <code>std_msgs/msg/String</code> type-la <code>/chatter</code> topic-ku message send pannum. Wall timer callback-a periodic-a call pannum; <code>spin()</code> node callbacks process aaga keep alive pannum.</p></section>`,
    quiz:{question:'Why is the publisher stored as a class member?',options:['So the publisher stays alive while the node uses it','To make the topic a Linux process','To avoid including std_msgs','Because C++ does not support local variables'],answer:0,explanation:'The publisher object must remain alive for as long as the node intends to publish. Keeping it as a member ties its lifetime to the node.'}
  }
};

window.RESOURCE_LINKS = [
  {name:'ROS 2 Documentation',url:'https://docs.ros.org/',kind:'Official documentation',topic:'ROS 2 concepts, tutorials and API references'},
  {name:'Gazebo Documentation',url:'https://gazebosim.org/docs/',kind:'Official documentation',topic:'Simulation, worlds, sensors and ROS integration'},
  {name:'MoveIt 2 Documentation',url:'https://moveit.picknik.ai/',kind:'Official documentation',topic:'Robot manipulation and motion planning'},
  {name:'Nav2 Documentation',url:'https://docs.nav2.org/',kind:'Official documentation',topic:'Autonomous mobile robot navigation'},
  {name:'ros2_control Documentation',url:'https://control.ros.org/',kind:'Official documentation',topic:'Controllers and hardware interfaces'},
  {name:'micro-ROS Documentation',url:'https://micro.ros.org/docs/',kind:'Official documentation',topic:'Microcontroller integration with ROS 2'},
  {name:'OpenCV Documentation',url:'https://docs.opencv.org/',kind:'Official documentation',topic:'Computer vision and image processing'},
  {name:'Modern Robotics',url:'https://modernrobotics.northwestern.edu/',kind:'University learning resource',topic:'Kinematics, dynamics and motion planning'},
  {name:'MIT OpenCourseWare',url:'https://ocw.mit.edu/',kind:'University learning resource',topic:'Mathematics, mechanics, control and computer science'},
  {name:'FreeCAD Documentation',url:'https://www.freecad.org/',kind:'Official project resource',topic:'Mechanical CAD and assemblies'},
  {name:'KiCad Documentation',url:'https://docs.kicad.org/',kind:'Official documentation',topic:'PCB design'},
  {name:'Espressif Documentation',url:'https://docs.espressif.com/',kind:'Official documentation',topic:'ESP32 firmware and ESP-IDF'},
  {name:'PX4 Documentation',url:'https://docs.px4.io/',kind:'Official documentation',topic:'Autopilot and drone robotics'},
  {name:'ROS-Industrial Training',url:'https://ros-industrial.github.io/ros2_i_training/',kind:'Open training resource',topic:'ROS 2 industrial robotics training'}
];
